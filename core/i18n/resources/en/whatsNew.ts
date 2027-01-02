export default {
  dontShowAgain: `Don't show these again`,
  experimental: 'Experimental',
  items: {
    codeViewOptions: {
      title: 'Records and Data Explorer: show codes, labels or both',
      description: `You can now choose how the values of code and taxon attributes are shown in **Data > Records** and in **Data > Explorer**: only the codes, only the labels (or the species names), or both. Showing only the codes makes the columns of the Data Explorer narrower.

- For all the attributes: open the **View** menu and select **Show codes** and/or **Show code labels**. In Records, the new View menu also has **Show names**, to show the attribute names instead of their labels.
- For a single attribute: choose **Codes**, **Labels** or **Codes and labels** from the eye icon in the column header (Records) or from the arrow in the attribute chip above the table (Data Explorer). **Default** follows the View menu.

In Records your choices are remembered in the browser; in the Data Explorer they are reset when the page is reloaded.`,
    },
    imagePreview: {
      title: 'Image preview in the data entry form',
      description: `File attributes of type **Image** can now show the photo directly in the data entry form: in the form designer, edit the attribute and check **Show image preview in the form**.

The preview follows the height given to the attribute in the form designer, where a placeholder shows its position. In data entry, click the preview to see the image larger and to download the original file with **Download**. Previews are loaded only when they come into view, so forms with many photos stay fast.`,
    },
    itemImages: {
      title: 'Images of category items and taxa',
      description: `Category items and taxa can now have **images** (up to 5 each), e.g. reference photos of a land use class or of a tree species: open an item in the category editor, or a taxon in the taxonomy editor, and click **Add image** (or drop or paste an image). Set the picture type, a caption and the credit; click an image to enlarge it or download it.

In the form designer, the **Item images** option of code and taxon attributes shows them in data entry as **Small thumbnails** or **Large tiles**: click an image to open the viewer with all the images of the item. They are shown in Arena Mobile too.`,
    },
    signInActivity: {
      title: 'Sign-in activity',
      description: `In **My profile > Sign-in activity** you can see where and when your account is used: the **open sessions** (Arena in a browser, Arena Mobile on a device) and the **sign-ins** of the last 90 days, with app, time, country and IP address.

Point at the info icon of a row to see the browser, operating system and device. If you see a session or a sign-in that you don't recognize, change your password and turn on two-factor authentication.`,
    },
    systemDashboardStatistics: {
      title: 'System administration: dashboard, statistics and app usage',
      description: `New pages in **System Administration**, for system admins:

- **Dashboard**: registered and active users right now (web and Arena Mobile), on a world map by country and in the list of the most active countries.
- **Statistics**: daily and monthly active users, registered users and new users per month.
- **App Usage**: use of Arena and Arena Mobile by the users per day, app version and platform (sign-ins, session refreshes and pages opened), with a filter and a **Visible columns** menu.

The country of a user is the one of the IP address of their latest sign-in (IP geolocation by DB-IP), otherwise the one in their profile.`,
    },
    aiFeaturesEnable: {
      title: 'AI features: turn them on in your profile',
      description: `AI features are now available, but they are off until you turn them on: open **My profile** (click your picture at the top right), go to **AI features**, choose **What AI can see** (e.g. **Help only** or **+ Survey design**) and click **Save**.

The **Arena default** provider is ready to use, with no API key to enter. You can change your choice or turn AI **Off** at any time.`,
    },
    taxonEditor: {
      title: 'Taxonomy editor: add, edit and sort taxa',
      description: `Taxa no longer need to be imported from a file: in the taxonomy editor click **Add taxon** to add one, or click a taxon (or its edit button) to change it in the new **Taxon** editor, with one input per vernacular name (**Add name** for more names in the same language). Taxa can be moved with the up and down arrows, or by changing their **Position**.

Click **Sort** to sort all the taxa **By code** or **By scientific name**.

It works in published taxonomies too: the published codes cannot be changed and the published vernacular names cannot be deleted.`,
    },
    appInfoAndNodeDateFunctions: {
      title: 'New expression functions: app info and node dates',
      description: `New functions for default values, relevance and validation rules:

- **appId()**, **appIdLabel()**, **appPlatform()**, **appVersion()**: the app editing the record (\`arena\` / \`am\`, **Arena** / **Arena Mobile**), its platform (\`web\`, \`android\` or \`ios\`) and its version. They are evaluated when the record is created and again when it is edited with another app, platform or app version: e.g. a **Read only** attribute with default value \`appIdLabel()\` and **Default value evaluated only one time** keeps the app that created the record.
- **nodeDateCreated(node)**, **nodeDateModified(node)**: creation and last modification date and time of an attribute or entity; for an entity, the last time any value in it changed, e.g. \`nodeDateModified(parent(this))\`.

In the basic expression editor, select them in the **Function** list: the builder of the node date functions lists the attributes reachable from the current node and the ancestor entities.`,
    },
    googleSignIn: {
      title: 'Sign in with your Google account',
      description: `On the login page, click **Sign in with Google** to sign in with your Google account (Gmail or Google Workspace) instead of typing your password.

The first time, the Google account is linked to your Arena account by its email address: use the same email address as your Arena account. Invited users can accept the invitation with Google too. Link or unlink your Google account in **My profile > Sign-in methods**; email and password login is still available.`,
    },
    twoFactorAuth: {
      title: 'Two-factor authentication',
      description: `Protect your account with **two-factor authentication (2FA)**: after your password, Arena asks for a verification code generated by an authenticator app on your phone (e.g. Google Authenticator or Authy).

In **My profile > Sign-in & security**, click **Manage 2FA**, add a device and scan the QR code with the app. Save the backup codes shown at the end: each of them lets you sign in once if you lose your phone.`,
    },
    aiFeatures: {
      title: 'AI features',
      description: `In **My profile > AI features**, choose **What AI can see**:

- **Help only**: your questions and passages from the Arena user manual;
- **+ Survey design**: also entities, attributes, labels, categories and expressions (no record values);
- **+ Record data**: also record values and query results.

With **Customize** you turn single features on or off. In **Providers**, use the **Arena default** provider or add your own: a **Local server** on your computer or network (e.g. LM Studio or Ollama) or a cloud provider with your API key (OpenAI, Anthropic, Google Gemini and others).`,
    },
    aiAssistant: {
      title: 'AI assistant',
      description: `Click the **AI assistant** button in the header to open a panel that works on the screen you are using:

- **Design**: builds and changes the survey in the form designer;
- **Analysis**: answers questions about the data with queries;
- **Cleaning**: looks for errors in the records and proposes fixes;
- **Help**: answers questions about Arena.

The changes it proposes are applied only after you review them. **Suggestions** (e.g. labels missing in a language) appear in the panel: click one to let the assistant do it.`,
    },
    surveyAiPolicy: {
      title: 'AI policy of the survey',
      description: `In **Survey Info > AI policy**, survey administrators choose where AI may process the content of the survey, separately for the **Survey design** and the **Record data**: **Off**, **On this device** (a local AI server), **Organisation server** or **Cloud**.

The stricter of this policy and the limits of the Arena server applies to every user of the survey.`,
    },
    mobileUploadEmailNotification: {
      title: 'Email notification of the records uploaded from Arena Mobile',
      description: `In **Survey info → Security**, check **Notify survey administrators by email when records are uploaded from Arena Mobile**: after each upload, every survey administrator receives an email listing the uploaded records, with their key values, whether they are new or updated, the user who created them, the dates and the number of validation errors and warnings.

One email is sent per upload, even when a device uploads many records. The option is available when **Allow uploading records from Arena Mobile to server** is checked, and it takes effect once the survey is published.`,
    },
    surveyGuestRole: {
      title: 'New role: Guest, to view the records without editing them',
      description: `Invite users with the new role **Guest** (**Users > Invite user**): they can view all the records of the survey, also in **Arena Mobile**, but they cannot edit or delete them, nor add new ones.

Add the guest to a **user group** (**Users > User Groups**) with qualifiers to show only a part of the data: the records whose qualifier attributes match the values of the group (e.g. the plots of a region). Groups with the **Can view the records of** setting give access to the records of other groups too.

Existing surveys get the new role automatically.`,
    },
    areaOfInterest: {
      title: 'Areas of interest: check if a location is inside an area',
      description: `In **Survey info → Map**, add one or more **areas of interest** (e.g. the municipalities of a pilot area), each with a name and a polygon in GeoJSON format. Check them on a map while adding them, one by one or all together (**Show all on map**), and show them as layers in **Data > Map**.

The new expression function \`geoDistanceToAOIBoundary(location, 'area_name')\` returns the distance in meters between a location and the boundary of the area: negative inside, positive outside. Compare it with the GPS accuracy (\`location.accuracy\`) to classify locations as inside, outside or uncertain, e.g. in default values of read-only attributes and in validation rules with severity *warning*. \`geoAOIContaining(location)\` returns the name of the area containing the location. Both work offline in **Arena Mobile** too.

Thanks to **[ASSEDEV Alerte Environnement](https://assedev.fr)** for the request.`,
    },
    dataQueryTotals: {
      title: 'Totals and percentages in the Data Explorer',
      description: `In **Data > Explorer**, in **Aggregate** mode with a single measure (e.g. the sum of the tree volume by species), open the **View** menu and choose **Show total and percentage**: each row shows its percentage of the total, and a **Total** row is added at the bottom of the table.

The **Show names** and **Show codes** options are in the **View** menu too.`,
    },
    mapWorkspace: {
      title: 'A new map workspace',
      description: `**Data > Map** has a new layout: the **Base map**, **Add data**, **Display** and **Tools** menus and a search box for coordinates and record keys at the top, the **Layers**, **Records** and **Legend** tabs on the side, and a status bar with the pointer coordinates and the scale.

Go through the records on the map, add your own files (KML, Shapefile, GeoJSON) or WMS / WMTS services, measure distances and areas and take screenshots.`,
    },
    dataMatrixExport: {
      title: `Export data as a matrix`,
      description: `In **Data > Explorer**, select a multiple entity (e.g. the species of each record), click **Export** and choose **Export as: Data matrix** to get a table with one row per species (or any other attribute) and one column per record, with the value you choose in the cells (e.g. cover).

This is the format needed by vegetation analysis tools such as **Turboveg**, **Juice** and **Synbiosys**. Set a filter in the Explorer to export only some of the records.`,
    },
    mobilePreview: {
      title: 'Preview the survey in Arena Mobile',
      description: `In the form designer, open the menu next to the **Preview** button and choose **Preview (mobile)** to try the draft survey as it looks in **Arena Mobile**, on a phone or a tablet, in portrait or landscape orientation.

The preview runs in the browser: some features of a real device (e.g. maps and camera) are not available.`,
    },
    requiredIf: {
      title: 'Conditionally required attributes',
      description: `In the form designer, in the **Validations** tab of an attribute, choose **Required when condition is met** and write the condition: the attribute is required only when the condition is true.

During data entry, the "Required value" error is shown only when the condition is met.`,
    },
    themeSelector: {
      title: 'Light and dark theme',
      description: `Use the **Theme** menu in the header (also in the login page) to switch between the **Light** and **Dark** theme, or follow your **System default**.`,
    },
    surveyCompare: {
      title: 'Compare and update surveys',
      description: `In the **Dashboard**, use **Advanced functions > Compare / update from file** to compare this survey with one exported from another Arena server (e.g. a test server) or with another survey on this server.

Review the differences and apply only the changes you select: they are saved as draft until you publish the survey.`,
    },
    usersBackup: {
      title: 'Backup and restore users',
      description: `In **Users**, use **Backup / Restore** to export all users, with their survey roles and user groups, and restore them into another Arena server.

Before restoring, you can choose what to do with every user.`,
    },
    samplingPointDataWhisp: {
      title: 'Whisp analysis of sampling points',
      description: `In the **sampling point data** category, use **Generate Whisp analysis** to analyze all the sampling point locations with **Open Foris Whisp**.

The analysis runs in the background and the results are saved in a new category.`,
    },
    dashboardUpgrade: {
      title: 'A new dashboard',
      description: `The **Dashboard** has a new look: records and contributors at a glance, a map of the collected data and the trend of the records added over time.`,
    },
    clearNonApplicableValues: {
      title: 'Non-relevant values are cleared',
      description: `During data entry, when a change makes other fields no longer relevant, their values are cleared, after asking you to confirm.

Survey admins can keep the old behavior with **Keep values of non-relevant attributes** (**Survey Info > Security**).`,
    },
    systemLogs: {
      title: 'System logs',
      description: `In **System Administration > System Logs**, follow the server logs live, with text and level filters.`,
    },
    dataQueryAiGenerate: {
      title: 'Create Data Explorer queries with AI',
      description: `In **Data Explorer**, describe the data you are looking for in plain language (e.g. *"number of trees by species in each province"*) and let AI build the query for you.

AI can also suggest a name and a description when you save a query.

*Requires AI features to be enabled in your user profile.*`,
    },
    recordPrint: {
      title: 'Print records',
      description: `Export a record as a printable **Word** or **PDF** document, pictures included, using the PDF button in the record editor.

You can choose the page orientation (portrait or landscape).`,
    },
    attributeClone: {
      title: 'Clone attributes in the form designer',
      description: `In the **form designer**, use the menu of an attribute to **clone** it into the same or another entity, with all its properties.`,
    },
    odkImport: {
      title: 'Import surveys and data from ODK',
      description: `Create a new survey from an **ODK form** (XForm, .xml): in **Home > New Survey > Import**, select **ODK (.xml)** as **Source**, then click **Start import**. The questions of the form become attributes, the repeats become multiple entities and the choice lists become categories, with the labels in all the languages of the form. Before publishing, define the key attributes of the root entity and fix the errors listed by **Publish**, if any.

Then import the data collected with **ODK Collect** in **Data > Data Import > ODK / ODK Collect**: a .zip file with one folder per submission (ODK Briefcase export). Submissions already imported are skipped.`,
    },
    positionTracking: {
      title: 'Position tracking: record the path walked in the field',
      description: `Check **Position tracking** in the **Basic** tab of a single **Geospatial** attribute: in **Arena Mobile**, the value of the attribute is the path walked by the user while filling in the record, recorded by tracking the position of the device.

The path cannot be edited manually. The option applies only to Arena Mobile.`,
    },
    dynamicEnumerator: {
      title: 'Dynamic enumeration of entities',
      description: `Use an **expression** to choose which category items generate the rows of an enumerated multiple entity: e.g. \`unique(plot.land_use)\` creates a row only for the land uses actually found in the plots.`,
    },
  },
  noItems: 'No new features to show.',
  showChangelog: `All changes and fixes (changelog)`,
  since: 'Since version {{version}}',
  slideCounter: '{{current}} of {{total}}',
  title: `What's new in Arena`,
}
