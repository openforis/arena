import './Chains.scss'

import { useNavigate } from 'react-router'

import * as Chain from '@common/analysis/chain'
import * as DateUtils from '@core/dateUtils'
import { analysisModules, appModuleUri } from '@webapp/app/appModules'
import { ButtonIconEdit } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import ErrorBadge from '@webapp/components/ErrorBadge'
import Table from '@webapp/components/Table'
import { useSurveyPreferredLang } from '@webapp/store/survey'

import HeaderLeft from './HeaderLeft'

const ChainsView = () => {
  const navigate = useNavigate()
  const lang = useSurveyPreferredLang()

  const onRowOpen = (chain) => navigate(`${appModuleUri(analysisModules.chain)}${Chain.getUuid(chain)}`)

  return (
    <Table
      className="chains"
      headerLeftComponent={HeaderLeft}
      module="processing-chains"
      onRowOpen={onRowOpen}
      columns={[
        {
          key: 'validation',
          width: '30px',
          renderItem: ({ item }) => (
            <ErrorBadge
              validation={Chain.getValidation(item)}
              className="error-badge-inverse"
              showIcon
              showLabel={false}
            />
          ),
        },
        {
          key: 'name',
          header: 'common.name',
          width: '1fr',
          renderItem: ({ item }) => Chain.getName(item),
        },
        {
          key: 'label',
          header: 'common.label',
          width: '1fr',
          renderItem: ({ item }) => Chain.getLabel(lang)(item),
        },
        {
          key: 'samplingDesign',
          header: 'analysis:chainView.samplingDesign',
          renderItem: ({ item }) => Chain.hasSamplingDesign(item) && <AppIcon name="check" />,
          width: '10rem',
        },
        {
          key: Chain.keys.dateCreated,
          header: 'common.dateCreated',
          renderItem: ({ item }) => DateUtils.formatDateTimeDisplay(Chain.getDateCreated(item)),
          width: '12rem',
        },
        {
          key: Chain.keys.dateModified,
          header: 'common.dateLastModified',
          renderItem: ({ item }) => DateUtils.formatDateTimeDisplay(Chain.getDateModified(item)),
          width: '12rem',
        },
        {
          key: Chain.keys.dateExecuted,
          header: 'analysis:chainView.dateExecuted',
          renderItem: ({ item }) => DateUtils.formatDateTimeDisplay(Chain.getDateExecuted(item)),
          width: '12rem',
        },
        {
          key: 'edit',
          width: '50px',
          renderItem: ({ item }) => <ButtonIconEdit onClick={() => onRowOpen(item)} />,
        },
      ]}
    />
  )
}

export default ChainsView
