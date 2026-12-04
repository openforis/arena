import { useEffect, useMemo, useState } from 'react'
import * as d3 from 'd3'

import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import { Countries } from '@core/countries'
import { useI18n } from '@webapp/store/system'
import { themeColors, withAlpha } from '@webapp/theme/tokens'

// light world map (scripts/generate-countries-small-geojson.ts): ISO 3166-1 alpha-3 code and marker position per country
const COUNTRIES_GEOJSON_URL = '/geo/countries-small.geojson'

const WIDTH = 960
const HEIGHT = 440
const MIN_FILL_PERCENT = 20
const MIN_MARKER_RADIUS = 3
const MAX_MARKER_RADIUS = 16
const markerFill = withAlpha(themeColors.success, 0.7)

type CountryFeature = d3.ExtendedFeature<d3.GeoGeometryObjects, { code: string; marker: [number, number] }>

let countriesPromise: Promise<CountryFeature[]> | null = null

const fetchCountries = (): Promise<CountryFeature[]> => {
  countriesPromise ??= fetch(COUNTRIES_GEOJSON_URL)
    .then((response) => response.json())
    .then((data: { features: CountryFeature[] }) => data.features)
    .catch((error) => {
      countriesPromise = null
      throw error
    })
  return countriesPromise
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
        code: feature.properties.code,
        d: pathGenerator(feature) ?? '',
        centroid: projection(feature.properties.marker),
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
      webUsersCount: stats?.activeWebUsersCount ?? 0,
      mobileUsersCount: stats?.activeMobileUsersCount ?? 0,
    })
  }

  return (
    <div className="users-world-map">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={i18n.t('systemDashboardView:usersMap.title')}
        data-testid="system-dashboard-users-map"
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
                fill: markerFill,
                stroke: themeColors.onSuccessContainer,
                strokeWidth: 1,
              }}
            >
              <title>{getTooltip(code)}</title>
            </circle>
          )
        })}
      </svg>
      <UsersWorldMapLegend />
    </div>
  )
}

const UsersWorldMapLegend = () => {
  const i18n = useI18n()
  return (
    <div className="users-world-map__legend">
      <div className="users-world-map__legend-item">
        <span
          className="users-world-map__legend-users"
          style={{
            background: `linear-gradient(to right, color-mix(in srgb, ${themeColors.primary} ${MIN_FILL_PERCENT}%, ${themeColors.primaryContainerLow}), ${themeColors.primary})`,
          }}
        />
        {i18n.t('systemDashboardView:usersMap.legendUsers')}
      </div>
      <div className="users-world-map__legend-item">
        <span
          className="users-world-map__legend-active-users"
          style={{ background: markerFill, border: `1px solid ${themeColors.onSuccessContainer}` }}
        />
        {i18n.t('systemDashboardView:usersMap.legendActiveUsers')}
      </div>
    </div>
  )
}
