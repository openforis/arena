import type { ArenaChain, ArenaSurvey, ArenaValidation } from '@openforis/arena-core'

import * as ObjectUtils from '@core/objectUtils'
import * as StringUtils from '@core/stringUtils'
import { isMetaItemNameDuplicate } from '@core/survey/metaItemNameValidator'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'
import * as Validator from '@core/validation/validator'

import * as Chain from './chain'

export const keys = {
  entityOrCategory: 'entityOrCategory',
}

const _validateLabelDefaultLanguageRequire =
  (defaultLang: string, errorMessageKey: string) => (_: string, item: object) =>
    StringUtils.isBlank(ObjectUtils.getLabel(defaultLang)(item)) ? ValidationResult.newInstance(errorMessageKey) : null

const _validationsCommonProps = (defaultLang: string) => ({
  [`${ObjectUtils.keys.props}.${ObjectUtils.keysProps.labels}`]: [
    _validateLabelDefaultLanguageRequire(defaultLang, Validation.messageKeys.analysis.labelDefaultLangRequired),
  ],
})

const _validateNameNotDuplicate =
  ({ chain, chains }: { chain: ArenaChain; chains: ArenaChain[] }) =>
  () => {
    const name = Chain.getName(chain)
    return isMetaItemNameDuplicate({ items: chains, getName: Chain.getName, name, uuid: Chain.getUuid(chain) })
      ? ValidationResult.newInstance(Validation.messageKeys.analysis.nameDuplicate, { name })
      : null
  }

const _validateAnalysisNodeDefs =
  ({ survey, chain }: { survey: ArenaSurvey; chain: ArenaChain }) =>
  () =>
    Survey.getAnalysisNodeDefs({ chain })(survey).length === 0
      ? ValidationResult.newInstance(Validation.messageKeys.analysis.analysisNodeDefsRequired)
      : null

/**
 * Validates a chain; the name must be unique among the given chains of the same survey.
 */
export const validateChain = async ({
  chain,
  chains,
  defaultLang,
  survey,
}: {
  chain: ArenaChain
  chains: ArenaChain[]
  defaultLang: string
  survey: ArenaSurvey
}): Promise<ArenaValidation> =>
  Validator.validate(chain, {
    [`${ObjectUtils.keys.props}.${Chain.keysProps.name}`]: [
      Validator.validateRequired(Validation.messageKeys.nameRequired),
      Validator.validateName(Validation.messageKeys.nameInvalid),
      Validator.validateNotKeyword(Validation.messageKeys.nameCannotBeKeyword),
      _validateNameNotDuplicate({ chain, chains }),
    ],
    ..._validationsCommonProps(defaultLang),
    analysisNodeDefs: [_validateAnalysisNodeDefs({ chain, survey })],
  })
