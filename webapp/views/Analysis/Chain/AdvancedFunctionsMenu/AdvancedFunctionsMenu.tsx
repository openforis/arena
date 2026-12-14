import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'

import * as Chain from '@common/analysis/chain'
import * as SurveyFile from '@core/survey/surveyFile'
import { Button, ButtonDelete, ButtonDownload, ButtonMenu } from '@webapp/components'
import { useConfirmAsync } from '@webapp/components/hooks'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { useSurveyCycleKey, useSurveyCycleKeys, useSurveyId, useSurveyPreferredLang } from '@webapp/store/survey'
import { NotificationActions } from '@webapp/store/ui'
import { ChainActions, useChain, useChainEditLocked } from '@webapp/store/ui/chain'
import { useAuthCanUseAnalysis } from '@webapp/store/user'

const isZipFile = (file) => file.name?.toLowerCase().endsWith('.zip')

const AdvancedFunctionsMenu = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const surveyId = useSurveyId()
  const chain = useChain()
  const cycle = useSurveyCycleKey()
  const cycleKeys = useSurveyCycleKeys()
  const lang = useSurveyPreferredLang()
  const chainEditLocked = useChainEditLocked()
  const canEditChain = useAuthCanUseAnalysis()
  const confirmAsync = useConfirmAsync()

  const chainUuid = Chain.getUuid(chain)

  const [mauFile, setMauFile] = useState(null)
  const [uploadingMauFile, setUploadingMauFile] = useState(false)
  const [deletingMauFile, setDeletingMauFile] = useState(false)

  const mauFileInputRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    const fetchMauFile = async () => {
      const file = await API.fetchChainMauFileSummary({ surveyId, chainUuid, cycle })
      if (!cancelled) setMauFile(file)
    }
    void fetchMauFile()
    return () => {
      cancelled = true
    }
  }, [surveyId, chainUuid, cycle])

  const deleteChain = useCallback(
    () => dispatch(ChainActions.deleteChain({ chain, navigate })),
    [chain, dispatch, navigate]
  )

  const onUploadButtonClick = useCallback(() => {
    mauFileInputRef.current.value = ''
    mauFileInputRef.current.click()
  }, [])

  const onMauFileSelected = useCallback(
    async (event) => {
      const file = event.target.files?.[0]
      if (!file) return

      if (!isZipFile(file)) {
        dispatch(NotificationActions.notifyWarning({ key: 'analysis:chainView.mauFile.invalidFileExtension' }))
        return
      }

      if (cycleKeys.length > 1) {
        const confirmed = await confirmAsync({
          key: 'analysis:chainView.mauFile.confirmCycleAssociation',
          params: { cycle: Number(cycle) + 1 },
        })
        if (!confirmed) return
      }

      if (mauFile) {
        const confirmed = await confirmAsync({ key: 'analysis:chainView.mauFile.confirmReplace' })
        if (!confirmed) return
      }

      setUploadingMauFile(true)
      try {
        const uploadedFile = await API.uploadChainMauFile({ surveyId, chainUuid, cycle, file })
        setMauFile(uploadedFile)
        dispatch(NotificationActions.notifyInfo({ key: 'analysis:chainView.mauFile.uploadComplete' }))
      } catch (error) {
        dispatch(
          NotificationActions.notifyError({
            key: 'appErrors:generic',
            params: { text: String(error?.message || error) },
          })
        )
      } finally {
        setUploadingMauFile(false)
      }
    },
    [chainUuid, confirmAsync, cycle, cycleKeys, dispatch, mauFile, surveyId]
  )

  const onDeleteMauFileClick = useCallback(async () => {
    const confirmed = await confirmAsync({ key: 'analysis:chainView.mauFile.confirmDelete' })
    if (!confirmed) return

    setDeletingMauFile(true)
    try {
      await API.deleteChainMauFile({ surveyId, chainUuid, cycle })
      setMauFile(null)
      dispatch(NotificationActions.notifyInfo({ key: 'analysis:chainView.mauFile.deleteComplete' }))
    } catch (error) {
      dispatch(
        NotificationActions.notifyError({
          key: 'appErrors:generic',
          params: { text: String(error?.message || error) },
        })
      )
    } finally {
      setDeletingMauFile(false)
    }
  }, [chainUuid, confirmAsync, cycle, dispatch, surveyId])

  const canEditChainNow = canEditChain && !chainEditLocked

  const items = useMemo(() => {
    const menuItems = [
      {
        key: 'chain-summary-download',
        content: (
          <ButtonDownload
            className="chain-summary-download-btn"
            fileName="chain_summary.json"
            href={API.getChainSummaryExportUrl({ surveyId, chainUuid })}
            label="analysis:chainView.downloadSummaryJSON"
            requestParams={{ cycle, lang }}
            variant="text"
          />
        ),
      },
    ]
    if (canEditChainNow) {
      menuItems.push({
        key: 'chain-mau-upload',
        content: (
          <Button
            disabled={uploadingMauFile}
            iconName="upload"
            iconSize={14}
            label="analysis:chainView.mauFile.upload"
            onClick={onUploadButtonClick}
            variant="text"
          />
        ),
      })
    }
    if (mauFile) {
      menuItems.push({
        key: 'chain-mau-download',
        content: (
          <ButtonDownload
            fileName={SurveyFile.getName(mauFile)}
            href={API.getChainMauFileDownloadUrl({ surveyId, chainUuid })}
            label="analysis:chainView.mauFile.download"
            requestParams={{ cycle }}
            variant="text"
          />
        ),
      })
    }
    if (mauFile && canEditChainNow) {
      menuItems.push({
        key: 'chain-mau-delete',
        content: (
          <ButtonDelete
            disabled={deletingMauFile}
            label="analysis:chainView.mauFile.delete"
            onClick={onDeleteMauFileClick}
          />
        ),
      })
    }
    if (canEditChainNow) {
      menuItems.push({
        key: 'chain-delete',
        content: <ButtonDelete label="analysis:chainView.deleteChain" onClick={deleteChain} />,
      })
    }
    return menuItems
  }, [
    canEditChainNow,
    chainUuid,
    cycle,
    deleteChain,
    deletingMauFile,
    lang,
    mauFile,
    onDeleteMauFileClick,
    onUploadButtonClick,
    surveyId,
    uploadingMauFile,
  ])

  return (
    <>
      <input ref={mauFileInputRef} accept=".zip" onChange={onMauFileSelected} style={{ display: 'none' }} type="file" />
      <ButtonMenu
        className="advanced-functions-menu-btn"
        iconName="settings"
        iconSize={16}
        items={items}
        label="common.advancedFunctions"
        size="small"
      />
    </>
  )
}

export default AdvancedFunctionsMenu
