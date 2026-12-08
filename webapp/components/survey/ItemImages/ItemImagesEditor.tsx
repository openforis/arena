import { useCallback, useRef, useState } from 'react'

import type { ItemImage, ItemImageQuality } from '@core/survey/itemImage'
import * as ItemImageUtils from '@core/survey/itemImage'
import { Button, ButtonIconDelete } from '@webapp/components/buttons'
import { Dropdown } from '@webapp/components/form'
import { FormItem, Input } from '@webapp/components/form/Input'
import { useConfirm, useNotifyError } from '@webapp/components/hooks'
import LabelsEditor from '@webapp/components/survey/LabelsEditor'
import { useSurveyId } from '@webapp/store/survey'
import { useI18nT } from '@webapp/store/system'
import * as DomUtils from '@webapp/utils/domUtils'

import { ItemImagesViewer } from './ItemImagesViewer'
import { ItemImageThumbnail } from './ItemImageThumbnail'
import { ItemImageUploadError, uploadItemImage } from './itemImageUploader'
import { getSurveyFileObjectUrl } from './useSurveyFileObjectUrl'

type ItemImagesEditorProps = {
  fileType: string // survey file type (categoryItemImage or taxonImage)
  images: ItemImage[]
  // label of the category item / taxon, in the title of the image viewer
  itemLabel?: string
  maxCount: number
  onChange: (images: ItemImage[]) => void
  pictureTypes: string[]
  quality: ItemImageQuality
  readOnly?: boolean
}

type ItemImageEditorProps = {
  image: ItemImage
  index: number
  count: number
  pictureTypes: string[]
  readOnly: boolean
  onDownload: () => void
  onEnlarge: () => void
  onUpdate: (image: ItemImage) => void
  onMove: (offset: number) => void
  onDelete: () => void
}

const ItemImageEditor = (props: ItemImageEditorProps) => {
  const { image, index, count, pictureTypes, readOnly, onDownload, onEnlarge, onUpdate, onMove, onDelete } = props
  const t = useI18nT()

  const pictureTypeItems = pictureTypes.map((key) => ({ key, label: t(`itemImages.pictureTypes.${key}`) }))
  const pictureType = ItemImageUtils.getPictureType(image)
  const pictureTypeSelection = pictureType ? pictureTypeItems.find((item) => item.key === pictureType) : null

  return (
    <div className="item-images-editor__image">
      <ItemImageThumbnail
        alt={image.name}
        image={image}
        onClick={onEnlarge}
        size={96}
        title={`${image.name ? `${image.name} - ` : ''}${t('itemImages.enlarge')}`}
      />
      <div className="item-images-editor__image-props">
        <FormItem label="itemImages.pictureType">
          <Dropdown
            clearable
            items={pictureTypeItems}
            itemValue="key"
            itemLabel="label"
            onChange={(item) => onUpdate({ ...image, pictureType: item?.key })}
            readOnly={readOnly}
            selection={pictureTypeSelection}
          />
        </FormItem>
        <LabelsEditor
          compactLanguage
          formLabelKey="itemImages.caption"
          labels={image.captions ?? {}}
          onChange={(captions) => onUpdate({ ...image, captions })}
          readOnly={readOnly}
        />
        <FormItem label="itemImages.credit">
          <Input
            value={ItemImageUtils.getCredit(image)}
            onChange={(credit) => onUpdate({ ...image, credit })}
            placeholder="itemImages.creditPlaceholder"
            readOnly={readOnly}
          />
        </FormItem>
      </div>
      <div className="item-images-editor__image-buttons">
        <Button iconName="download" onClick={onDownload} title="itemImages.download" variant="text" />
        {!readOnly && (
          <>
            <Button
              disabled={index === 0}
              iconName="arrowBack"
              onClick={() => onMove(-1)}
              title="itemImages.moveLeft"
              variant="text"
            />
            <Button
              disabled={index === count - 1}
              iconName="arrowForward"
              onClick={() => onMove(1)}
              title="itemImages.moveRight"
              variant="text"
            />
            <ButtonIconDelete onClick={onDelete} title="itemImages.delete" />
          </>
        )}
      </div>
    </div>
  )
}

/**
 * Editor of the images of a category item or taxon: add (click, drop or paste), reorder, delete and describe them.
 */
export const ItemImagesEditor = (props: ItemImagesEditorProps) => {
  const { fileType, images, itemLabel, maxCount, onChange, pictureTypes, quality, readOnly = false } = props

  const t = useI18nT()
  const surveyId = useSurveyId()
  const confirm = useConfirm()
  const notifyError = useNotifyError()
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)

  const canAdd = !readOnly && !uploading && images.length < maxCount

  const addFiles = useCallback(
    async (files: File[]) => {
      const available = maxCount - images.length
      if (files.length > available) {
        notifyError({ key: 'itemImages.errors.maxCountReached', params: { maxCount } })
      }
      const filesToUpload = files.slice(0, Math.max(0, available))
      if (filesToUpload.length === 0) return
      setUploading(true)
      const added: ItemImage[] = []
      try {
        for (const file of filesToUpload) {
          // one at a time: every image is resized in the browser before upload
          added.push(await uploadItemImage({ surveyId, file, quality, fileType })) // NOSONAR
        }
      } catch (error) {
        if (error instanceof ItemImageUploadError) {
          notifyError({ key: error.key, params: error.params })
        } else {
          notifyError({ key: 'appErrors:generic', params: { text: String(error?.response?.data?.message ?? error) } })
        }
      } finally {
        setUploading(false)
      }
      if (added.length > 0) onChange([...images, ...added])
    },
    [fileType, images, maxCount, notifyError, onChange, quality, surveyId]
  )

  const onFilesSelected = (fileList: FileList | null) => {
    const files = Array.from(fileList ?? [])
    if (files.length > 0) void addFiles(files)
  }

  const updateImage = (index: number) => (image: ItemImage) =>
    onChange(images.map((img, i) => (i === index ? image : img)))

  const moveImage = (index: number) => (offset: number) => {
    const imagesUpdated = [...images]
    const [image] = imagesUpdated.splice(index, 1)
    imagesUpdated.splice(index + offset, 0, image)
    onChange(imagesUpdated)
  }

  const downloadImage = (image: ItemImage) => async () => {
    const url = await getSurveyFileObjectUrl({ surveyId, fileUuid: image.fileUuid })
    if (url) {
      DomUtils.downloadToFile(url, image.name ?? image.fileUuid)
    } else {
      notifyError({ key: 'itemImages.errors.readError' })
    }
  }

  const deleteImage = (index: number) => () =>
    confirm({
      key: 'itemImages.deleteConfirm',
      onOk: () => onChange(images.filter((_img, i) => i !== index)),
      onCancel: undefined,
    })

  return (
    <fieldset className="item-images-editor">
      <legend>
        {t('itemImages.title')} ({images.length}/{maxCount})
      </legend>
      {images.map((image, index) => (
        <ItemImageEditor
          key={image.fileUuid}
          image={image}
          index={index}
          count={images.length}
          pictureTypes={pictureTypes}
          readOnly={readOnly}
          onDownload={downloadImage(image)}
          onEnlarge={() => setViewerIndex(index)}
          onUpdate={updateImage(index)}
          onMove={moveImage(index)}
          onDelete={deleteImage(index)}
        />
      ))}
      {canAdd && (
        <button
          type="button"
          className={`item-images-editor__drop-area${dragOver ? ' drag-over' : ''}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragOver(false)
            onFilesSelected(event.dataTransfer.files)
          }}
          onPaste={(event) => onFilesSelected(event.clipboardData.files)}
        >
          <span className="item-images-editor__drop-area-label">{t('itemImages.add')}</span>
          <span className="item-images-editor__drop-area-hint">{t('itemImages.addHint')}</span>
        </button>
      )}
      {uploading && <div className="item-images-editor__uploading">{t('itemImages.uploading')}</div>}
      <input
        ref={inputRef}
        type="file"
        accept={ItemImageUtils.acceptedMimeTypes.join(',')}
        multiple
        hidden
        onChange={(event) => {
          onFilesSelected(event.target.files)
          event.target.value = ''
        }}
      />
      {viewerIndex !== null && (
        <ItemImagesViewer
          images={images}
          initialIndex={viewerIndex}
          itemLabel={itemLabel ?? ''}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </fieldset>
  )
}
