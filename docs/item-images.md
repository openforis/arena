# Category item and taxon images

Category items and taxa can have images (e.g. a photo of a land cover class, or the leaf and bark of a species),
shown during data entry in Arena and Arena Mobile.

## Model

- `core/survey/itemImage.ts`: the `ItemImage` type (`fileUuid`, `name`, `size`, `width`, `height`, `pictureType`,
  `captions` by language, `credit`), the picture types, the limits and the list settings.
- The images are stored in the `images` prop of the category item (`CategoryItem.keysProps.images`) or of the taxon
  (`Taxon.propKeys.images`), in their order (the first one is the main image).
- Every image is a survey file (`file` table and file storage) of type `categoryItemImage` or `taxonImage`
  (`SurveyFile.itemImageFileTypes`). A file is never updated: replacing an image uploads a new file.
- List settings, in the `itemImages` prop of the category or taxonomy: `quality` (`standard`: 1280 px, `compact`: 800 px)
  and `maxCount` (images per item, default 2, at most 5).
- Display in data entry: `itemImagesDisplay` layout prop of code and taxon node defs (`none`, `thumbnails` (default),
  `tiles`, only for code attributes rendered as checkboxes).
- Code attributes rendered as checkboxes, when some items have images (`CodeItemChoiceList`): every item is a bordered
  selectable box with the radio button / checkbox, the image and the label, so that it is clear which item an image
  belongs to; `thumbnails`: a list (an empty box for the items without images keeps the labels aligned); `tiles`: a grid
  of cards with the image on top (an "enlarge" button opens the viewer) and the radio button / checkbox with the label
  below. Thumbnails show the number of images of the item when more than one.
- Taxon attributes (`NodeDefTaxon`): the selected taxon's image (96 px) is next to the code / name fields, or below
  them when the attribute is too narrow; 24 px in table cells.

## Upload

The browser resizes and compresses every image before upload (`webapp/components/survey/ItemImages/imageResizer.ts`:
WebP, or JPEG when the browser cannot encode WebP) with the quality of the list, then sends it to
`POST /api/survey/:surveyId/file`. The server (`SurveyService.insertSurveyFile`) checks the content (JPEG, PNG or WebP),
the size (at most 1 MB after resize) and the survey files quota. The editor then saves the `images` prop of the item
(category item prop update, with `ItemImage.cleanupImages`) or the taxon (taxon editor save).
In the editor (`ItemImagesEditor`) a click on an image opens it in the viewer (`ItemImagesViewer`); the editor and the
viewer can download the stored (resized) image.

Web clients read the images with `GET /api/survey/:surveyId/file/:fileUuid` (auth token in the header, see
`useSurveyFileObjectUrl`, which caches them for the session: files are immutable).

## Lifecycle

- Files uploaded but never saved in an item, or removed from it, are deleted after the survey is published
  (`SurveyManager.deleteUnusedSurveyFiles`): the referenced uuids are read from `props` and `props_draft` of the items
  and taxa.
- Data entry of published surveys shows the published images (node ref data); the form preview the draft ones.
- The mobile preview (Arena Mobile web build in an iframe) cannot call the API: it asks Arena for each image
  (`itemImageRequest` message) and `MobilePreviewPanel` sends back the file as a Blob (`itemImage` message).
- Category and taxonomy imports (CSV / Excel) keep the images of the items with the same codes: the images are not in
  the import files (`fetchItemImagesByCodes` in `categoryItemsUpdater.ts`, `taxonImagesByCode` in `taxonomyImportJob.ts`).
- Imports from a ZIP file (see below) replace the images of every item with the ones in the file.

## Import with images (ZIP)

Categories and taxonomies can be imported from a ZIP file with the table file (CSV or Excel, in the root folder) and
the image files (in the `images` folder). The "Template for import" menus have "with images" variants that generate
such a ZIP file (`itemImagesImportTemplate.ts`): table with the image columns, example images and a README.

- Columns (`core/survey/itemImageImportColumns.ts`), for N from 1 to the max number of images per item: `image_N` (file
  name, looked up in `images/` and then in the root folder), `image_N_type` (picture type), `image_N_caption_LANG`,
  `image_N_credit`. An item with empty image columns has no images.
- The image columns are recognized only in ZIP files: in CSV / Excel imports they are still extra properties.
- The category import summary lists the image columns (one row per image) and the number of image files in the ZIP file
  (`imageColumns`, `imageFilesCount` in the summary).
- The template example images are public domain / CC0 photos in `server/modules/survey/manager/itemImagesTemplateExamples`
  (sources and authors in its `SOURCES.md`, authors also in the credit column of the templates).
- The browser resizes the images in the ZIP file before the upload, with the quality of the list
  (`prepareItemImagesImportZip`), keeping the entry names.
- The server extracts the table file into a temp file and reads the images from the ZIP file (`ItemImagesImportZip`),
  then checks and stores them in the import transaction (`ItemImagesImporter`: format, 1 MB, survey files space, max
  number of images, picture type); the same image file used by more items is stored once.
- Survey export / import and clone: the image files are exported in `surveyfiles/` with their summaries in
  `surveyfiles/itemImageFiles.json` (`SurveyFilesExportJob`, `SurveyFilesImportJob`).

## Arena Mobile

The mobile survey package (`SurveyMobilePackage.getAllFileSummaries`) includes the images of the category items and
taxa in the survey ref data. The app can ask for the package with `POST /api/mobile/survey/:surveyId/package` and
`excludedFileUuids` (the images it already has), so updating a survey downloads only the new images.
