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

## Upload

The browser resizes and compresses every image before upload (`webapp/components/survey/ItemImages/imageResizer.ts`:
WebP, or JPEG when the browser cannot encode WebP) with the quality of the list, then sends it to
`POST /api/survey/:surveyId/file`. The server (`SurveyService.insertSurveyFile`) checks the content (JPEG, PNG or WebP),
the size (at most 1 MB after resize) and the survey files quota. The editor then saves the `images` prop of the item
(category item prop update, with `ItemImage.cleanupImages`) or the taxon (taxon editor save).

Web clients read the images with `GET /api/survey/:surveyId/file/:fileUuid` (auth token in the header, see
`useSurveyFileObjectUrl`, which caches them for the session: files are immutable).

## Lifecycle

- Files uploaded but never saved in an item, or removed from it, are deleted after the survey is published
  (`SurveyManager.deleteUnusedSurveyFiles`): the referenced uuids are read from `props` and `props_draft` of the items
  and taxa.
- Data entry of published surveys shows the published images (node ref data); the form preview the draft ones.
- Category and taxonomy imports (CSV / Excel) keep the images of the items with the same codes: the images are not in
  the import files (`fetchItemImagesByCodes` in `categoryItemsUpdater.ts`, `taxonImagesByCode` in `taxonomyImportJob.ts`).
- Survey export / import and clone: the image files are exported in `surveyfiles/` with their summaries in
  `surveyfiles/itemImageFiles.json` (`SurveyFilesExportJob`, `SurveyFilesImportJob`).

## Arena Mobile

The mobile survey package (`SurveyMobilePackage.getAllFileSummaries`) includes the images of the category items and
taxa in the survey ref data. The app can ask for the package with `POST /api/mobile/survey/:surveyId/package` and
`excludedFileUuids` (the images it already has), so updating a survey downloads only the new images.
