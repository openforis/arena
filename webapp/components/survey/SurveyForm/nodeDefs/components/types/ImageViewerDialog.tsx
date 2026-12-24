import './ImageViewerDialog.scss'

import { ButtonDownload } from '@webapp/components/buttons'
import { Modal, ModalBody, ModalFooter } from '@webapp/components/Modal'

import { ImagePreview } from './ImagePreview'

type ImageViewerDialogProps = {
  // image just uploaded by this client: when missing, the image is downloaded from the url
  file?: File | null
  fileName: string
  onClose: () => void
  url: string
}

/**
 * Shows the original image of a file attribute in a dialog, with a button to download it.
 */
export const ImageViewerDialog = ({ file = null, fileName, onClose, url }: ImageViewerDialogProps) => (
  <Modal
    className="image-viewer-dialog"
    onClose={onClose}
    showCloseButton
    stopEventsPropagation
    title="surveyForm:nodeDefFile.imagePreview"
  >
    <ModalBody>
      <ImagePreview alt={fileName} file={file} path={url} />
      <div className="image-viewer-dialog__file-name">{fileName}</div>
    </ModalBody>
    <ModalFooter>
      <ButtonDownload fileName={fileName} href={url} variant="contained" />
    </ModalFooter>
  </Modal>
)
