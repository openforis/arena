import { useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import * as d3 from 'd3'

import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import { Countries } from '@core/countries'
import { useI18n } from '@webapp/store/system'
import { themeColors, withAlpha } from '@webapp/theme/tokens'

// Natural Earth countries (true lon/lat), already served for the Equal Earth base layer
const COUNTRIES_GEOJSON_URL = '/geo/natural-earth-equal-earth-eq2merc.geojson'
// Natural Earth codes that differ from the ISO 3166-1 alpha-3 ones stored in the user props
const naturalEarthCodeAliases: Record<string, string> = { SDS: 'SSD' }
const excludedCodes = new Set(['ATA'])

const WIDTH = 960
const HEIGHT = 440
const MIN_FILL_PERCENT = 20
const MIN_MARKER_RADIUS = 3
const MAX_MARKER_RADIUS = 16

type CountryFeature = d3.ExtendedFeature<d3.GeoGeometryObjects, { admin: string }>

let countriesPromise: Promise<CountryFeature[]> | null = null

// the simplified Natural Earth data has degenerate rings (less than 4 positions) that d3-geo can't draw
const MIN_RING_POSITIONS = 4

// d3-geo expects clockwise exterior rings: reverse the ones covering more than half of the sphere
const rewindPolygon = (rings: number[][][]): number[][][] => {
  const validRings = rings.filter((ring) => ring.length >= MIN_RING_POSITIONS)
  if (validRings.length === 0) return validRings
  const polygon = { type: 'Polygon', coordinates: validRings } as d3.GeoPermissibleObjects
  return d3.geoArea(polygon) > 2 * Math.PI ? validRings.map((ring) => [...ring].reverse()) : validRings
}

const rewindFeature = (feature: CountryFeature): CountryFeature => {
  const geometry = feature.geometry as { type: string; coordinates: unknown }
  if (geometry.type === 'Polygon') {
    return {
      ...feature,
      geometry: { type: 'Polygon', coordinates: rewindPolygon(geometry.coordinates as number[][][]) },
    }
  }
  if (geometry.type === 'MultiPolygon') {
    const coordinates = (geometry.coordinates as number[][][][]).map(rewindPolygon).filter((rings) => rings.length > 0)
    return { ...feature, geometry: { type: 'MultiPolygon', coordinates } }
  }
  return feature
}

const fetchCountries = (): Promise<CountryFeature[]> => {
  countriesPromise ??= fetch(COUNTRIES_GEOJSON_URL)
    .then((response) => response.json())
    .then((data: { features: CountryFeature[] }) =>
      data.features.filter((feature) => !excludedCodes.has(feature.properties.admin)).map(rewindFeature)
    )
    .catch((error) => {
      countriesPromise = null
      throw error
    })
  return countriesPromise
}

const getCountryCode = (feature: CountryFeature): string => {
  const code = feature.properties.admin
  return naturalEarthCodeAliases[code] ?? code
}

// centroid of the largest polygon, so that overseas territories don't move the marker away from the mainland
const getMarkerCentroid = (feature: CountryFeature): [number, number] => {
  const geometry = feature.geometry as { type: string; coordinates: unknown }
  if (geometry.type !== 'MultiPolygon') return d3.geoCentroid(feature)
  const polygons = (geometry.coordinates as number[][][][]).map(
    (coordinates) => ({ type: 'Polygon', coordinates }) as d3.GeoPermissibleObjects
  )
  const largest = d3.greatest(polygons, (polygon) => d3.geoArea(polygon))
  return d3.geoCentroid(largest)
}

const useCountryFeatures = () => {
  const [features, setFeatures] = useState<CountryFeature[] | null>(null)
  useEffect(() => {
    let canceled = false
    fetchCountries()
      .then((result) => {
        if (!canceled) setFeatures(result)
      })
      .catch(() => {
        if (!canceled) setFeatures([])
      })
    return () => {
      canceled = true
    }
  }, [])
  return features
}

type UsersWorldMapProps = {
  countries: SystemDashboardCountryUsers[]
}

/**
 * World map (Equal Earth projection) coloring the countries by registered users,
 * with a marker sized by the active users.
 */
export const UsersWorldMap = (props: UsersWorldMapProps) => {
  const { countries } = props
  const i18n = useI18n()
  const features = useCountryFeatures()

  const statsByCode = useMemo(
    () => new Map(countries.filter((c) => c.countryCode).map((c) => [c.countryCode as string, c])),
    [countries]
  )

  const projection = useMemo(() => d3.geoEqualEarth().fitSize([WIDTH, HEIGHT], { type: 'Sphere' }), [])
  const pathGenerator = useMemo(() => d3.geoPath(projection), [projection])

  const countryPaths = useMemo(
    () =>
      (features ?? []).map((feature) => ({
        code: getCountryCode(feature),
        d: pathGenerator(feature) ?? '',
        centroid: projection(getMarkerCentroid(feature)),
      })),
    [features, pathGenerator, projection]
  )

  const maxUsers = d3.max(countries, (c) => (c.countryCode ? c.usersCount : 0)) ?? 0
  const maxActiveUsers = d3.max(countries, (c) => (c.countryCode ? c.activeUsersCount : 0)) ?? 0
  const fillScale = d3
    .scaleLog()
    .domain([1, Math.max(2, maxUsers)])
    .range([MIN_FILL_PERCENT, 100])
    .clamp(true)
  const radiusScale = d3
    .scaleSqrt()
    .domain([1, Math.max(2, maxActiveUsers)])
    .range([MIN_MARKER_RADIUS, MAX_MARKER_RADIUS])
    .clamp(true)

  const getFill = (usersCount: number): string =>
    usersCount > 0
      ? `color-mix(in srgb, ${themeColors.primary} ${Math.round(fillScale(usersCount))}%, ${themeColors.primaryContainerLow})`
      : themeColors.surfaceVariant

  const getTooltip = (code: string): string => {
    const stats = statsByCode.get(code)
    return i18n.t('systemDashboardView:usersMap.tooltip', {
      country: Countries.getCountryName({ code }),
      usersCount: stats?.usersCount ?? 0,
      activeUsersCount: stats?.activeUsersCount ?? 0,
    })
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Box
        component="svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={i18n.t('systemDashboardView:usersMap.title')}
        data-testid="system-dashboard-users-map"
        sx={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <path d={pathGenerator({ type: 'Sphere' }) ?? ''} style={{ fill: themeColors.background }} />
        {countryPaths.map(({ code, d }, index) => (
          <path
            // the same code can be used by more than one feature (e.g. disputed areas)
            key={`${code}-${index}`}
            d={d}
            style={{
              fill: getFill(statsByCode.get(code)?.usersCount ?? 0),
              stroke: themeColors.outline,
              strokeWidth: 0.5,
            }}
          >
            <title>{getTooltip(code)}</title>
          </path>
        ))}
        {countryPaths.map(({ code, centroid }, index) => {
          const activeUsersCount = statsByCode.get(code)?.activeUsersCount ?? 0
          if (!centroid || activeUsersCount === 0) return null
          return (
            <circle
              key={`marker-${code}-${index}`}
              cx={centroid[0]}
              cy={centroid[1]}
              r={radiusScale(activeUsersCount)}
              style={{
                fill: withAlpha(themeColors.success, 0.7),
                stroke: themeColors.onSuccessContainer,
                strokeWidth: 1,
              }}
            >
              <title>{getTooltip(code)}</title>
            </circle>
          )
        })}
      </Box>
      <UsersWorldMapLegend />
    </Box>
  )
}

const legendSwatchSx = { display: 'inline-block', width: 48, height: 10, borderRadius: '2px' }

const UsersWorldMapLegend = () => {
  const i18n = useI18n()
  return (
    <Box
      sx={{ display: 'flex', gap: 3, alignItems: 'center', fontSize: '0.8rem', color: themeColors.onSurfaceVariant }}
    >
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Box
          component="span"
          sx={{
            ...legendSwatchSx,
            background: `linear-gradient(to right, color-mix(in srgb, ${themeColors.primary} ${MIN_FILL_PERCENT}%, ${themeColors.primaryContainerLow}), ${themeColors.primary})`,
          }}
        />
        {i18n.t('systemDashboardView:usersMap.legendUsers')}
      </Box>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            width: 12,
            height: 12,
            borderRadius: '50%',
            bgcolor: withAlpha(themeColors.success, 0.7),
            border: `1px solid ${themeColors.onSuccessContainer}`,
          }}
        />
        {i18n.t('systemDashboardView:usersMap.legendActiveUsers')}
      </Box>
    </Box>
  )
}
