import { useDeleteTaxonomyIfEmpty } from './useDeleteTaxonomyIfEmpty'
import { useInit } from './useInit'
import { useRefreshTaxonomy } from './useRefreshTaxonomy'
import { useToggleEditExtraPropertiesPanel } from './useToggleEditExtraPropertiesPanel'
import { useToggleEditVernacularLanguagesPanel } from './useToggleEditVernacularLanguagesPanel'
import { useUpdate } from './useUpdate'
import { useUpdateTaxonomyExtraPropDef } from './useUpdateTaxonomyExtraPropDef'
import { useUpdateVernacularLanguageCodes } from './useUpdateVernacularLanguageCodes'
import { useUpload } from './useUpload'

export const useActions = ({ setState }) => ({
  init: useInit({ setState }),
  upload: useUpload({ setState }),
  update: useUpdate({ setState }),
  refreshTaxonomy: useRefreshTaxonomy({ setState }),
  deleteTaxonomyIfEmpty: useDeleteTaxonomyIfEmpty({ setState }),
  toggleEditExtraPropertiesPanel: useToggleEditExtraPropertiesPanel({ setState }),
  updateTaxonomyExtraPropDef: useUpdateTaxonomyExtraPropDef({ setState }),
  toggleEditVernacularLanguagesPanel: useToggleEditVernacularLanguagesPanel({ setState }),
  updateVernacularLanguageCodes: useUpdateVernacularLanguageCodes({ setState }),
})
