import axios from 'axios'

import * as A from '@core/arena'
import * as Taxonomy from '@core/survey/taxonomy'

// ==== READ
export const fetchTaxonomies = async ({ surveyId, draft = true, validate = false, search = '' }) => {
  const {
    data: { list: taxonomies },
  } = await axios.get(`/api/survey/${surveyId}/taxonomies`, {
    params: { draft, validate, search },
  })
  return taxonomies
}

export const fetchTaxonomy = async ({ surveyId, taxonomyUuid, draft = true, validate = true }) => {
  const {
    data: { taxonomy },
  } = await axios.get(`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}`, {
    params: { draft, validate },
  })
  return taxonomy
}

// ==== CREATE
export const createTaxonomy = async ({ surveyId, name }: { surveyId: number; name: string }) => {
  const {
    data: { taxonomy },
  } = await axios.post(`/api/survey/${surveyId}/taxonomies`, Taxonomy.newTaxonomy({ [Taxonomy.keysProps.name]: name }))

  return taxonomy
}

export const cloneTaxonomyFromSurvey = async ({ surveyId, sourceSurveyId, sourceTaxonomyUuid }) => {
  const {
    data: { taxonomy },
  } = await axios.post(`/api/survey/${surveyId}/taxonomies/clone-from-survey`, {
    sourceSurveyId,
    sourceTaxonomyUuid,
  })

  return taxonomy
}

export const uploadTaxa = ({ surveyId, taxonomyUuid, formData }) =>
  axios.post(`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/upload`, formData)

//  ==== UPDATE
export const updateTaxonomy = ({ surveyId, taxonomyUuid, data }) =>
  axios.put(`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}`, data)

export const updateTaxonomyExtraPropDef = async ({
  surveyId,
  taxonomyUuid,
  propName,
  extraPropDef,
  deleted = false,
}) => {
  const {
    data: { taxonomy },
  } = await axios.put(`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/extradef`, {
    propName,
    extraPropDef: A.stringify(extraPropDef),
    deleted,
  })
  return taxonomy
}

// ==== TAXA
const getTaxaUrl = ({ surveyId, taxonomyUuid }) => `/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/taxa`

export const countTaxa = async ({ surveyId, taxonomyUuid, draft = true }) => {
  const {
    data: { count },
  } = await axios.get(`${getTaxaUrl({ surveyId, taxonomyUuid })}/count`, { params: { draft } })
  return count
}

// returns the validation (and the taxon when saved); with dryRun the taxon is only validated
export const insertTaxon = async ({ surveyId, taxonomyUuid, taxon, dryRun = false }) => {
  const { data } = await axios.post(getTaxaUrl({ surveyId, taxonomyUuid }), { taxon, dryRun })
  return data
}

// returns the validation (and the taxon when saved); with dryRun the taxon is only validated
export const updateTaxon = async ({ surveyId, taxonomyUuid, taxonUuid, taxon, dryRun = false }) => {
  const { data } = await axios.put(`${getTaxaUrl({ surveyId, taxonomyUuid })}/${taxonUuid}`, { taxon, dryRun })
  return data
}

export const moveTaxon = ({ surveyId, taxonomyUuid, taxonUuid, index }) =>
  axios.put(`${getTaxaUrl({ surveyId, taxonomyUuid })}/${taxonUuid}/move`, { index })

export const sortTaxa = ({ surveyId, taxonomyUuid, sortBy }) =>
  axios.put(`${getTaxaUrl({ surveyId, taxonomyUuid })}/sort`, { sortBy })

export const deleteTaxon = ({ surveyId, taxonomyUuid, taxonUuid }) =>
  axios.delete(`${getTaxaUrl({ surveyId, taxonomyUuid })}/${taxonUuid}`)

// the unpublished vernacular names of the removed languages are deleted only if deleteUnpublishedVernacularNames is true
export const updateTaxonomyVernacularLanguageCodes = async ({
  surveyId,
  taxonomyUuid,
  langCodes,
  deleteUnpublishedVernacularNames = false,
}) => {
  const {
    data: { taxonomy },
  } = await axios.put(`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/vernacular-languages`, {
    langCodes,
    deleteUnpublishedVernacularNames,
  })
  return taxonomy
}

// number of vernacular names in a language: all of them and the published ones
export const fetchVernacularNamesCount = async ({
  surveyId,
  taxonomyUuid,
  lang,
}): Promise<{ total: number; published: number }> => {
  const { data } = await axios.get(
    `/api/survey/${surveyId}/taxonomies/${taxonomyUuid}/vernacular-languages/${lang}/names-count`
  )
  return data
}

export const deleteTaxonomyIfEmpty = async ({ surveyId, taxonomyUuid }) => {
  const {
    data: { taxonomies: updatedTaxonomies },
  } = await axios.delete(`/api/survey/${surveyId}/taxonomies/${taxonomyUuid}`, { data: { onlyIfEmpty: true } })
  const deleted = !updatedTaxonomies[taxonomyUuid]
  return deleted
}
