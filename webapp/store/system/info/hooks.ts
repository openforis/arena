import { useSelector } from 'react-redux'

import * as SystemInfoState from './state'
export const useSystemConfigActivityLogDisabled = (): boolean =>
  useSelector(SystemInfoState.isConfigActivityLogDisabled)
export const useSystemConfigAiFeaturesEnabled = (): boolean => useSelector(SystemInfoState.isConfigAiFeaturesEnabled)
export const useSystemConfigExperimentalFeatures = (): boolean =>
  useSelector(SystemInfoState.getConfigExperimentalFeatures)
export const useSystemConfigFileUploadLimitMB = (): number => useSelector(SystemInfoState.getConfigFileUploadLimitMB)
