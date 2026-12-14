import {
  locationItemExtraDefName,
  samplingPointDataCategoryName,
  samplingPointDataWhispCategoryName,
} from '@core/survey/category'

export default {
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
      columnTypeSummary: 'Ebene {{level}} $t(categories:categoryEdit.importSummary.columnType.{{type}})',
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
