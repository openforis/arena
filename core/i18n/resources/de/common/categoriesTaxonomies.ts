import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
  taxonomy: {
    header: 'Taxonomie',
    createTaxonomy: {
      dialogTitle: 'Neue Taxonomie',
    },
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'taxonomy'})`,
    confirmDelete: 'Taxonomie {{taxonomyName}} löschen?\n$t(common.cantUndoWarning)',
    cloneFromAnotherSurvey: {
      title: 'Taxonomie aus anderer Erhebung klonen',
      sourceSurvey: 'Quellerhebung',
      sourceTaxonomy: 'Quelltaxonomie',
      loadingSurveys: 'Erhebungen werden geladen ...',
      noSurveysAvailable: 'Keine Erhebungen verfügbar',
      selectSurveyFirst: 'Wählen Sie zuerst eine Erhebung aus',
      loadingTaxonomies: 'Taxonomien werden geladen ...',
      noTaxonomiesAvailable: 'In der ausgewählten Erhebung sind keine Taxonomien verfügbar',
    },
    edit: {
      nameDuplicateNotSaved:
        'Der Name "{{name}}" wird bereits von einer anderen Taxonomie verwendet und wurde daher nicht gespeichert: Ändern Sie ihn, bevor Sie den Editor verlassen.',
      taxonomyListName: 'Name der Taxonomieliste',
      taxaNotImported: 'Nicht importierte Taxa',
      family: 'Familie',
      genus: 'Gattung',
      scientificName: '$t(surveyForm:nodeDefTaxon.scientificName)',
      synonym: 'Synonym/lateinisch',
      importMissingPublishedTaxa:
        '{{count}} veröffentlichte Taxa wurden in der Importdatei nicht gefunden und unverändert hinter den importierten Taxa belassen. Codes: {{codes}}',
      importMissingPublishedTaxaTruncated: '$t(taxonomy.edit.importMissingPublishedTaxa) (+{{extra}} weitere)',
      addTaxon: 'Taxon hinzufügen',
      deleteTaxonConfirm: 'Taxon {{code}} - {{scientificName}} löschen?\n$t(common.cantUndoWarning)',
      filterTaxa: 'Filter',
      filterTaxaInfo:
        'Zeigt nur die Taxa, deren Code, Familie, Gattung, wissenschaftlicher Name oder Volksname den eingegebenen Text enthält (ohne Groß-/Kleinschreibung). Solange die Taxa gefiltert sind, können sie nicht nach oben oder unten verschoben werden: Position im Taxonformular verwenden.',
      noTaxaMatchingFilter: 'Keine Taxa entsprechen dem Filter',
      importTemplate: {
        templateTypeInfo:
          'Spezifisch: die Spalten dieser Taxonomie (ihre Volkssprachen und zusätzlichen Eigenschaften). Generisch: Beispielspalten (Synonym, einige Volkssprachen und zusätzliche Eigenschaften), an jede Taxonomie anpassbar.',
        templateTypes: {
          generic: 'Generisch',
          specific: 'Spezifisch für diese Taxonomie',
        },
      },
      sortTaxa: 'Sortieren',
      sortTaxaBy: {
        code: 'Nach Code',
        scientificName: 'Nach wissenschaftlichem Namen',
      },
      sortTaxaConfirm: {
        code: 'Alle Taxa nach Code sortieren? Die vordefinierten Taxa (Unbekannt, Nicht gelistet) bleiben am Ende.',
        scientificName:
          'Alle Taxa nach wissenschaftlichem Namen sortieren? Die vordefinierten Taxa (Unbekannt, Nicht gelistet) bleiben am Ende.',
      },
      vernacularLanguages: {
        confirmDeleteWithNames:
          'Sprache {{language}} entfernen? {{count}} Trivialname(n) in dieser Sprache werden gelöscht.\n$t(common.cantUndoWarning)',
        confirmDelete: 'Sprache {{language}} entfernen?',
        empty: 'Keine Sprachen',
        info: 'Sprachen der Trivialnamen der Taxa. Eine von veröffentlichten Trivialnamen verwendete Sprache kann nicht entfernt werden; die nicht veröffentlichten werden mit ihr gelöscht.',
        title: 'Sprachen der Trivialnamen',
      },
      taxonEditor: {
        addVernacularName: 'Namen hinzufügen',
        deleteVernacularName: 'Namen löschen',
        vernacularNamePublished: 'Veröffentlichter Name: Er kann umbenannt, aber nicht gelöscht werden',
        codePublished: 'Der Code eines veröffentlichten Taxons kann nicht geändert werden',
        position: 'Position',
        title: 'Taxon',
        titleNew: 'Neues Taxon',
        vernacularNames: 'Trivialnamen',
      },
    },
    taxaCount: 'Anzahl der Taxa',
    vernacularNameLabel: 'Bezeichnung des Trivialnamens',
  },
  categoryList: {
    batchImport: 'Kategorien stapelweise importieren (aus ZIP)',
    batchImportCompleteSuccessfully: `{{importedCategories}} Kategorien erfolgreich importiert!
{{insertedCategories}} neu
{{updatedCategories}} aktualisiert`,
    cloneFromAnotherSurvey: {
      title: 'Kategorie aus anderer Erhebung klonen',
      sourceSurvey: 'Quellerhebung',
      sourceCategory: 'Quellkategorie',
      loadingSurveys: 'Erhebungen werden geladen ...',
      noSurveysAvailable: 'Keine Erhebungen verfügbar',
      selectSurveyFirst: 'Wählen Sie zuerst eine Erhebung aus',
      loadingCategories: 'Kategorien werden geladen ...',
      noCategoriesAvailable: 'In der ausgewählten Erhebung sind keine Kategorien verfügbar',
    },
    itemsCount: 'Anzahl der Elemente',
    structure: 'Struktur',
    types: {
      flat: 'Flach',
      hierarchical: 'Hierarchisch',
      reportingData: 'Auswertungsdaten',
      geoPackage: 'GeoPackage',
      samplingPointData: 'Stichprobenpunktdaten',
    },
  },
  itemImages: {
    title: 'Bilder',
    add: 'Bild hinzufügen',
    addHint:
      'Klicken, ein Bild ablegen oder einfügen (JPEG, PNG oder WebP). Es wird vor dem Hochladen automatisch verkleinert.',
    caption: 'Bildunterschrift',
    credit: 'Urheber',
    creditPlaceholder: 'Fotograf, Lizenz...',
    delete: 'Bild löschen',
    deleteConfirm: 'Dieses Bild löschen?',
    download: 'Bild herunterladen',
    enlarge: 'Zum Vergrößern klicken',
    errors: {
      formatNotSupported:
        'Format nicht unterstützt: JPEG, PNG oder WebP verwenden (HEIC-Fotos müssen zuerst konvertiert werden)',
      maxCountReached: 'Maximale Anzahl an Bildern erreicht ({{maxCount}})',
      originalTooBig: 'Die Datei ist zu groß ({{size}}): das Maximum ist {{maxSize}}',
      readError: 'Das Bild konnte nicht gelesen werden',
    },
    maxCount: 'Max. Bilder pro Element',
    pictureType: 'Bildtyp',
    pictureTypes: {
      wholePlant: 'Ganzer Baum / ganze Pflanze',
      leaf: 'Blatt',
      bark: 'Rinde',
      flower: 'Blüte',
      fruit: 'Frucht',
      seed: 'Samen',
      general: 'Allgemein',
      detail: 'Detail',
      other: 'Sonstiges',
    },
    quality: 'Bildqualität',
    qualities: {
      standard: 'Standard (1280 px, ~200 KB)',
      compact: 'Kompakt (800 px, ~80 KB)',
    },
    settingsTitle: 'Elementbilder',
    uploading: 'Bild wird hochgeladen...',
    viewerTitle: 'Bilder von {{item}}',
  },
  categoryEdit: {
    importTemplate: {
      templateTypeInfo:
        'Spezifisch: die Spalten dieser Kategorie (ihre Ebenen, die Sprachen der Erhebung und ihre zusätzlichen Eigenschaften). Generisch: Beispielspalten (drei Ebenen und einige zusätzliche Eigenschaften), an jede Kategorie anpassbar. Stichprobenpunktdaten: Beispielspalten der Stichprobenpunktdaten (drei Ebenen und die Standortkoordinaten), ohne Bilder.',
      templateTypes: {
        generic: 'Generisch',
        samplingPointData: 'Stichprobenpunktdaten',
        specific: 'Spezifisch für diese Kategorie',
      },
    },
    header: 'Kategorie',
    nameDuplicateNotSaved:
      'Der Name "{{name}}" wird bereits von einer anderen Kategorie verwendet und wurde daher nicht gespeichert: Ändern Sie ihn, bevor Sie den Editor verlassen.',
    addLevel: 'Ebene hinzufügen',
    categoryName: 'Kategoriename',
    cantBeDeleted: `$t(common.cantBeDeletedUsedItem, {'item': 'category'})`,
    cantBeDeletedLevel: `$t(common.cantBeDeletedUsedItem, {'item': 'category level'})`,
    confirmDelete: 'Kategorie {{categoryName}} löschen?\n$t(common.cantUndoWarning)',
    confirmDeleteEmptyCategory: 'Die Kategorie ist **leer** und wird gelöscht. Fortfahren?',
    confirmDeleteLevel: 'Kategorieebene „{{levelName}}“ mit allen Elementen löschen?\n$t(common.cantUndoWarning)',
    confirmDeleteItem: `Element löschen?

$t(common.cantUndoWarning)`,
    confirmDeleteItemWithChildren: `Element mit allen untergeordneten Elementen löschen?

$t(common.cantUndoWarning)`,
    convertToReportingDataCategory: {
      buttonLabel: 'In Auswertungsdaten konvertieren',
      confirmMessage: `Diese Kategorie in eine Auswertungsdatenkategorie konvertieren?

Die Ebenen werden in level_1, level_2 ... level_N umbenannt und den Elementen wird die Zusatzeigenschaft „area“ hinzugefügt.`,
    },
    convertToSimpleCategory: {
      confirmMessage: 'Diese Auswertungsdatenkategorie in eine einfache Kategorie konvertieren?',
    },
    convertToSamplingPointDataCategory: {
      buttonLabel: 'In Stichprobenpunktdaten konvertieren',
      confirmMessage: `Diese Kategorie in die Stichprobenpunktdatenkategorie konvertieren?

Die Kategorie wird in „${samplingPointDataCategoryName}“ umbenannt und den Elementen wird die Zusatzeigenschaft „${locationItemExtraDefName}“ hinzugefügt.`,
    },
    convertToGeoPackageCategory: {
      buttonLabel: 'In GeoPackage-Kategorie konvertieren',
      confirmMessage: `Diese Kategorie in eine GeoPackage-Kategorie konvertieren?

Den Elementen wird die Zusatzeigenschaft „${locationItemExtraDefName}“ hinzugefügt.`,
    },
    convertGeoPackageCategoryToSimple: {
      buttonLabel: 'In einfache Kategorie konvertieren',
      confirmMessage: `Diese GeoPackage-Kategorie in eine einfache Kategorie konvertieren?

Die Zusatzeigenschaft „${locationItemExtraDefName}“ wird entsperrt und kann wie jede andere Zusatzeigenschaft umbenannt, in ihrem Typ geändert oder gelöscht werden. Ihre Daten bleiben unverändert.`,
    },
    convertSamplingPointDataCategoryToSimple: {
      buttonLabel: 'In einfache Kategorie konvertieren',
      confirmMessage: `Diese Stichprobenpunktdatenkategorie in eine einfache Kategorie konvertieren?

Der Kategoriename wird geleert (Sie müssen einen neuen Namen vergeben), und die Zusatzeigenschaft „${locationItemExtraDefName}“ wird entsperrt. Sie kann dann wie jede andere Zusatzeigenschaft umbenannt, in ihrem Typ geändert oder gelöscht werden. Ihre Daten bleiben unverändert.`,
    },
    geoPackageCategory: 'Diese Kategorie unterstützt Geodaten',
    geoPackageCategoryInfo: `Diese Kategorie besitzt die Zusatzeigenschaft „${locationItemExtraDefName}“, wodurch sie als GeoPackage-Datei exportiert werden kann.`,
    samplingPointDataCategoryType: 'Dies ist die Stichprobenpunktdatenkategorie',
    samplingPointDataCategoryTypeInfo: `Dies ist eine vordefinierte Kategorie für Stichprobenpunktdaten. Sie besitzt die Zusatzeigenschaft „${locationItemExtraDefName}“, wodurch sie als GeoPackage-Datei exportiert werden kann.`,
    samplingPointDataCategoryLocationMissing: `Die Zusatzeigenschaft „${locationItemExtraDefName}“ fehlt`,
    createCategory: {
      dialogTitle: 'Neue Kategorie',
      menuLabel: 'Kategorie hinzufügen',
      simple: 'Einfache Kategorie',
      otherTypes: 'Weitere Kategorietypen',
    },
    createSamplingPointDataCategory: {
      buttonLabel: 'Stichprobenpunktdatenkategorie',
      description: 'Vordefinierte Kategorie für Stichprobenpunktdaten mit einem Positionsfeld für jedes Element.',
      message: `Neue Stichprobenpunktdatenkategorie erstellen?

Den Elementen wird die Zusatzeigenschaft „${locationItemExtraDefName}“ hinzugefügt.`,
    },
    createGeoPackageCategory: {
      buttonLabel: 'Kategorie mit Geodatenunterstützung',
      description:
        'Fügt den Elementen ein Positionsfeld hinzu, damit die Kategorie als GeoPackage-Datei exportiert werden kann.',
      message: `Neue Kategorie mit Geodatenunterstützung erstellen?

Den Elementen wird die Zusatzeigenschaft „${locationItemExtraDefName}“ hinzugefügt.`,
    },
    deleteItem: 'Element löschen',
    level: {
      title: 'Ebene {{levelPosition}}',
      noItemsDefined: 'Keine Elemente definiert',
      selectItemFromPreviousLevel: 'Wählen Sie ein Element der vorherigen Ebene aus',
    },

    importSummary: {
      columnTypeImage: 'Bild {{index}}',
      imagesInfo:
        '{{count}} Bilddateien in der ZIP-Datei gefunden: die Bilder der Elemente werden durch die der Datei ersetzt (Elemente mit leeren Bildspalten haben keine Bilder).',
      imagesInfoNoColumns: 'Die ZIP-Datei hat keine Bildspalten: die Bilder der Elemente bleiben erhalten.',
      columns: 'Spalte',
      columnTypeSummary: 'Ebene {{level}} $t(categoryEdit.importSummary.columnType.{{type}})',
      columnTypeExtra: '$t(extraProp.label)',
      columnTypeDescription: 'Beschreibung ({{language}})',
      columnTypeLabel: 'Bezeichnung ({{language}})',
      columnType: {
        code: 'Code',
        description: 'Beschreibung',
        label: 'Bezeichnung',
        extra: '$t(extraProp.label)',
      },
      dataType: 'Datentyp',
      title: 'Zusammenfassung des Kategorieimports',
    },
    reportingData: 'Auswertungsdaten',
    exportToGeoPackage: 'Als GeoPackage exportieren',
    exportToGeoPackageSkippedItems: '{{count}} Element(e) ohne gültige Position wurden übersprungen.',
    generateSamplingPointDataWhisp: {
      buttonLabel: 'Whisp-Analyse erzeugen',
      confirmMessage: `Whisp-Analyse für alle Stichprobenpunkte erzeugen?

- Jeder Stichprobenpunkt mit Positionsangabe wird zur Analyse an Open Foris Whisp gesendet.
- Die Ergebnisse werden mit den Stichprobenpunktdaten kombiniert und in der Kategorie „${samplingPointDataWhispCategoryName}“ gespeichert.
- Falls die Kategorie „${samplingPointDataWhispCategoryName}“ bereits vorhanden ist, wird ihr Inhalt ersetzt.
- Die Analyse läuft im Hintergrund und kann je nach Anzahl der Stichprobenpunkte mehrere Minuten dauern.`,
    },
  },
}
