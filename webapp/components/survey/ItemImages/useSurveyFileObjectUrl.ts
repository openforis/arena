import { useEffect, useState } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import { ApiConstants } from '@webapp/service/api/utils/apiConstants'
import { useSurveyId } from '@webapp/store/survey'

// survey files are immutable (a new uuid for every upload): their object URLs are cached for the whole session
const objectUrlPromisesByKey = new Map<string, Promise<string | null>>()

const fetchObjectUrl = async (url: string): Promise<string | null> => {
  const headers: Record<string, string> = {}
  const authToken = ApiConstants.getAuthToken()
  if (authToken) headers.Authorization = `Bearer ${authToken}`
  const response = await fetch(url, { headers })
  if (!response.ok) return null
  return URL.createObjectURL(await response.blob())
}

export const getSurveyFileObjectUrl = ({ surveyId, fileUuid }: { surveyId: number; fileUuid: ArenaUuid }) => {
  const key = `${surveyId}/${fileUuid}`
  let promise = objectUrlPromisesByKey.get(key)
  if (!promise) {
    promise = fetchObjectUrl(`/api/survey/${surveyId}/file/${fileUuid}`).catch(() => null)
    objectUrlPromisesByKey.set(key, promise)
    // a failed fetch can be retried later
    void promise.then((url) => {
      if (!url) objectUrlPromisesByKey.delete(key)
    })
  }
  return promise
}

// puts an already available image (e.g. just uploaded) into the cache, so it is not downloaded again
export const putSurveyFileObjectUrl = ({
  surveyId,
  fileUuid,
  blob,
}: {
  surveyId: number
  fileUuid: ArenaUuid
  blob: Blob
}) => {
  objectUrlPromisesByKey.set(`${surveyId}/${fileUuid}`, Promise.resolve(URL.createObjectURL(blob)))
}

/**
 * Returns an object URL of the survey file with the given uuid (fetched with the auth token), null while loading.
 */
export const useSurveyFileObjectUrl = (fileUuid: ArenaUuid | null | undefined): string | null => {
  const surveyId = useSurveyId()
  const [state, setState] = useState<{ key: string | null; url: string | null }>({ key: null, url: null })
  const key = fileUuid ? `${surveyId}/${fileUuid}` : null

  useEffect(() => {
    if (!fileUuid) return undefined
    let mounted = true
    void getSurveyFileObjectUrl({ surveyId, fileUuid }).then((url) => {
      if (mounted) setState({ key: `${surveyId}/${fileUuid}`, url })
    })
    return () => {
      mounted = false
    }
  }, [fileUuid, surveyId])

  return state.key === key ? state.url : null
}
