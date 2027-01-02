export default {
  dontShowAgain: 'Nicht erneut anzeigen',
  experimental: 'Experimentell',
  items: {
    codeViewOptions: {
      title: 'Datensätze und Daten-Explorer: Codes, Bezeichnungen oder beides anzeigen',
      description: `Sie können jetzt wählen, wie die Werte von Code- und Taxon-Attributen in **Daten > Datensätze** und unter **Daten > Explorer** angezeigt werden: nur die Codes, nur die Bezeichnungen (oder die Artnamen) oder beides. Wenn nur die Codes angezeigt werden, sind die Spalten im Explorer schmaler.

- Für alle Attribute: Öffnen Sie das Menü **Ansicht** und wählen Sie **Codes anzeigen** und/oder **Bezeichnungen der Codes anzeigen**. Unter Datensätze enthält das neue Menü auch **Namen anzeigen**, um die Attributnamen statt der Bezeichnungen anzuzeigen.
- Für ein einzelnes Attribut: Wählen Sie **Codes**, **Bezeichnungen** oder **Codes und Bezeichnungen** über das Augensymbol in der Spaltenüberschrift (Datensätze) oder über den Pfeil im Attribut-Chip über der Tabelle (Explorer). **Standard** folgt dem Menü Ansicht.

Unter Datensätze merkt sich der Browser Ihre Auswahl; im Explorer wird sie beim Neuladen der Seite zurückgesetzt.`,
    },
    imagePreview: {
      title: 'Bildvorschau im Dateneingabeformular',
      description: `Dateiattribute vom Typ **Bild** können das Foto jetzt direkt im Dateneingabeformular anzeigen: Bearbeiten Sie das Attribut im Formular-Designer und aktivieren Sie **Bildvorschau im Formular anzeigen**.

Die Vorschau richtet sich nach der Höhe, die das Attribut im Formular-Designer hat; dort zeigt ein Platzhalter ihre Position. Klicken Sie bei der Dateneingabe auf die Vorschau, um das Bild größer zu sehen und die Originaldatei mit **Herunterladen** zu speichern. Vorschauen werden erst geladen, wenn sie sichtbar werden, sodass Formulare mit vielen Fotos schnell bleiben.`,
    },
    itemImages: {
      title: 'Bilder von Kategorieelementen und Taxa',
      description: `Kategorieelemente und Taxa können jetzt **Bilder** haben (bis zu 5 pro Element), z. B. Referenzfotos einer Landnutzungsklasse oder einer Baumart: Öffnen Sie ein Element im Kategorie-Editor oder ein Taxon im Taxonomie-Editor und klicken Sie auf **Bild hinzufügen** (oder ziehen Sie ein Bild hinein bzw. fügen Sie es ein). Legen Sie Bildtyp, Beschriftung und Bildnachweis fest; klicken Sie auf ein Bild, um es zu vergrößern oder herunterzuladen.

Im Formular-Designer zeigt die Option **Elementbilder** der Code- und Taxon-Attribute sie bei der Dateneingabe als **Kleine Vorschaubilder** oder **Große Kacheln** an: Klicken Sie auf ein Bild, um den Betrachter mit allen Bildern des Elements zu öffnen. Sie werden auch in Arena Mobile angezeigt.`,
    },
    signInActivity: {
      title: 'Anmeldeaktivität',
      description: `Unter **Mein Profil > Anmeldeaktivität** sehen Sie, wo und wann Ihr Konto verwendet wird: die **offenen Sitzungen** (Arena im Browser, Arena Mobile auf einem Gerät) und die **Anmeldungen** der letzten 90 Tage, mit App, Uhrzeit, Land und IP-Adresse.

Zeigen Sie auf das Infosymbol einer Zeile, um Browser, Betriebssystem und Gerät zu sehen. Wenn Sie eine Sitzung oder Anmeldung nicht erkennen, ändern Sie Ihr Passwort und aktivieren Sie die Zwei-Faktor-Authentifizierung.`,
    },
    systemDashboardStatistics: {
      title: 'Systemverwaltung: Dashboard, Statistiken und App-Nutzung',
      description: `Neue Seiten in der **Systemverwaltung** für Systemadministratoren:

- **Dashboard**: registrierte und aktuell aktive Benutzer (Web und Arena Mobile) auf einer Weltkarte nach Ländern und in der Liste der aktivsten Länder.
- **Statistiken**: täglich und monatlich aktive Benutzer, registrierte Benutzer und neue Benutzer pro Monat.
- **App-Nutzung**: Nutzung von Arena und Arena Mobile durch die Benutzer pro Tag, App-Version und Plattform (Anmeldungen, Sitzungsaktualisierungen und geöffnete Seiten), mit einem Filter und einem Menü **Sichtbare Spalten**.

Das Land eines Benutzers ist das der IP-Adresse seiner letzten Anmeldung (IP-Geolokalisierung von DB-IP), andernfalls das in seinem Profil.`,
    },
    aiFeaturesEnable: {
      title: 'KI-Funktionen: in Ihrem Profil aktivieren',
      description: `KI-Funktionen sind jetzt verfügbar, aber ausgeschaltet, bis Sie sie aktivieren: Öffnen Sie **Mein Profil** (klicken Sie oben rechts auf Ihr Bild), gehen Sie zu **KI-Funktionen**, wählen Sie **Was die KI sehen darf** (z. B. **Nur Hilfe** oder **+ Erhebungsdesign**) und klicken Sie auf **Speichern**.

Der Anbieter **Arena-Standard** ist sofort einsatzbereit, ohne API-Schlüssel. Sie können Ihre Auswahl jederzeit ändern oder die KI ausschalten.`,
    },
    taxonEditor: {
      title: 'Taxonomie-Editor: Taxa hinzufügen, bearbeiten und sortieren',
      description: `Taxa müssen nicht mehr aus einer Datei importiert werden: Klicken Sie im Taxonomie-Editor auf **Taxon hinzufügen**, um eines hinzuzufügen, oder klicken Sie auf ein Taxon (oder seine Bearbeiten-Schaltfläche), um es im neuen **Taxon**-Editor zu ändern, mit einem Eingabefeld pro Trivialname (**Namen hinzufügen** für weitere Namen in derselben Sprache). Taxa können mit den Pfeilen nach oben und unten oder durch Ändern ihrer **Position** verschoben werden.

Klicken Sie auf **Sortieren**, um alle Taxa **Nach Code** oder **Nach wissenschaftlichem Namen** zu sortieren.

Das funktioniert auch in veröffentlichten Taxonomien: Die veröffentlichten Codes können nicht geändert und die veröffentlichten Trivialnamen nicht gelöscht werden.`,
    },
    appInfoAndNodeDateFunctions: {
      title: 'Neue Ausdrucksfunktionen: App-Informationen und Knotendaten',
      description: `Neue Funktionen für Standardwerte, Relevanz- und Validierungsregeln:

- **appId()**, **appIdLabel()**, **appPlatform()**, **appVersion()**: die App, die den Datensatz bearbeitet (\`arena\` / \`am\`, **Arena** / **Arena Mobile**), ihre Plattform (\`web\`, \`android\` oder \`ios\`) und ihre Version. Sie werden beim Erstellen des Datensatzes ausgewertet und erneut, wenn er mit einer anderen App, Plattform oder App-Version bearbeitet wird: z. B. behält ein **Schreibgeschützt**-Attribut mit dem Standardwert \`appIdLabel()\` und **Standardwert nur einmal auswerten** die App, die den Datensatz erstellt hat.
- **nodeDateCreated(node)**, **nodeDateModified(node)**: Datum und Uhrzeit der Erstellung und der letzten Änderung eines Attributs oder einer Entität; bei einer Entität der Zeitpunkt, zu dem sich zuletzt einer ihrer Werte geändert hat, z. B. \`nodeDateModified(parent(this))\`.

Wählen Sie sie im einfachen Ausdruckseditor in der Liste **Funktion** aus: der Assistent der Knotendatum-Funktionen listet die vom aktuellen Knoten aus erreichbaren Attribute und die übergeordneten Entitäten auf.`,
    },
    googleSignIn: {
      title: 'Mit Ihrem Google-Konto anmelden',
      description: `Klicken Sie auf der Anmeldeseite auf **Mit Google anmelden**, um sich mit Ihrem Google-Konto (Gmail oder Google Workspace) anzumelden, ohne Ihr Passwort einzugeben.

Beim ersten Mal wird das Google-Konto über seine E-Mail-Adresse mit Ihrem Arena-Konto verknüpft: Verwenden Sie dieselbe E-Mail-Adresse wie für Ihr Arena-Konto. Eingeladene Benutzer können die Einladung auch mit Google annehmen. Verknüpfen oder trennen Sie Ihr Google-Konto unter **Mein Profil > Anmeldemethoden**; die Anmeldung mit E-Mail und Passwort bleibt verfügbar.`,
    },
    twoFactorAuth: {
      title: 'Zwei-Faktor-Authentifizierung',
      description: `Schützen Sie Ihr Konto mit der **Zwei-Faktor-Authentifizierung (2FA)**: Nach Ihrem Passwort fragt Arena nach einem Bestätigungscode, den eine Authenticator-App auf Ihrem Telefon erzeugt (z. B. Google Authenticator oder Authy).

Klicken Sie unter **Mein Profil > Anmeldung und Sicherheit** auf **2FA verwalten**, fügen Sie ein Gerät hinzu und scannen Sie den QR-Code mit der App. Bewahren Sie die am Ende angezeigten Backup-Codes auf: Mit jedem davon können Sie sich einmal anmelden, falls Sie Ihr Telefon verlieren.`,
    },
    aiFeatures: {
      title: 'KI-Funktionen',
      description: `Wählen Sie unter **Mein Profil > KI-Funktionen**, **Was die KI sehen darf**:

- **Nur Hilfe**: Ihre Fragen und Auszüge aus dem Arena-Benutzerhandbuch;
- **+ Erhebungsdesign**: auch Entitäten, Attribute, Beschriftungen, Kategorien und Ausdrücke (keine erfassten Werte);
- **+ Erfasste Daten**: auch die Werte der Datensätze und Abfrageergebnisse.

Mit **Anpassen** schalten Sie einzelne Funktionen ein oder aus. Unter **Anbieter** verwenden Sie den **Arena-Standard** oder fügen Ihren eigenen hinzu: einen **lokalen Server** auf Ihrem Computer oder in Ihrem Netzwerk (z. B. LM Studio oder Ollama) oder einen Cloud-Anbieter mit Ihrem API-Schlüssel (OpenAI, Anthropic, Google Gemini und andere).`,
    },
    aiAssistant: {
      title: 'KI-Assistent',
      description: `Klicken Sie in der Kopfzeile auf **KI-Assistent**, um ein Panel zu öffnen, das mit dem aktuellen Bildschirm arbeitet:

- **Design**: erstellt und ändert die Erhebung im Formular-Designer;
- **Analyse**: beantwortet Fragen zu den Daten mit Abfragen;
- **Bereinigung**: sucht Fehler in den Datensätzen und schlägt Korrekturen vor;
- **Hilfe**: beantwortet Fragen zu Arena.

Vorgeschlagene Änderungen werden erst angewendet, nachdem Sie sie geprüft haben. Im Panel erscheinen **Vorschläge** (z. B. fehlende Beschriftungen in einer Sprache): Klicken Sie auf einen, damit der Assistent ihn umsetzt.`,
    },
    surveyAiPolicy: {
      title: 'KI-Richtlinie der Erhebung',
      description: `Unter **Erhebungsinformationen > KI-Richtlinie** legen die Erhebungsadministratoren fest, wo die KI den Inhalt der Erhebung verarbeiten darf, getrennt für das **Erhebungsdesign** und die **Erfassten Daten**: **Aus**, **Auf diesem Gerät** (ein lokaler KI-Server), **Organisationsserver** oder **Cloud**.

Es gilt die strengere Einstellung aus dieser Richtlinie und den Grenzen des Arena-Servers, für alle Benutzer der Erhebung.`,
    },
    mobileUploadEmailNotification: {
      title: 'E-Mail-Benachrichtigung bei aus Arena Mobile hochgeladenen Datensätzen',
      description: `Aktivieren Sie unter **Erhebungsinformationen → Sicherheit** die Option **Erhebungsadministratoren per E-Mail benachrichtigen, wenn Datensätze aus Arena Mobile hochgeladen werden**. Nach jedem Upload erhalten alle Erhebungsadministratoren eine E-Mail mit den hochgeladenen Datensätzen, ihren Schlüsselwerten, dem Status „neu“ oder „aktualisiert“, dem Ersteller, den Datumsangaben sowie der Anzahl der Validierungsfehler und Warnungen.

Pro Upload wird eine E-Mail gesendet, auch wenn ein Gerät viele Datensätze hochlädt. Die Option ist verfügbar, wenn **Hochladen von Datensätzen aus Arena Mobile auf den Server zulassen** aktiviert ist, und wird nach Veröffentlichung der Erhebung wirksam.`,
    },
    surveyGuestRole: {
      title: 'Neue Rolle „Gast“ zum Anzeigen von Datensätzen ohne Bearbeitungsrecht',
      description: `Laden Sie Benutzer mit der neuen Rolle **Gast** ein (**Benutzer → Benutzer einladen**). Sie können alle Datensätze der Erhebung auch in **Arena Mobile** anzeigen, jedoch weder bearbeiten oder löschen noch neue hinzufügen.

Fügen Sie den Gast einer **Benutzergruppe** (**Benutzer → Benutzergruppen**) mit Qualifikatoren hinzu, um nur einen Teil der Daten anzuzeigen: Datensätze, deren Qualifikatorattribute den Gruppenwerten entsprechen (z. B. Probeflächen einer Region). Gruppen mit der Einstellung **Kann Datensätze folgender Gruppen anzeigen** gewähren zusätzlich Zugriff auf Datensätze anderer Gruppen.

Vorhandene Erhebungen erhalten die neue Rolle automatisch.`,
    },
    areaOfInterest: {
      title: 'Interessengebiete: Prüfen, ob eine Position innerhalb eines Gebiets liegt',
      description: `Fügen Sie unter **Erhebungsinformationen → Karte** ein oder mehrere **Interessengebiete** hinzu (z. B. Gemeinden eines Pilotgebiets), jeweils mit Name und Polygon im GeoJSON-Format. Prüfen Sie sie beim Hinzufügen einzeln oder gemeinsam (**Alle auf der Karte anzeigen**) und zeigen Sie sie unter **Daten → Karte** als Ebenen an.

Die neue Ausdrucksfunktion \`geoDistanceToAOIBoundary(location, 'area_name')\` liefert den Abstand in Metern zwischen einer Position und der Gebietsgrenze: negativ innerhalb, positiv außerhalb. Vergleichen Sie ihn mit der GPS-Genauigkeit (\`location.accuracy\`), um Positionen als innen, außen oder unsicher einzustufen, etwa in Standardwerten schreibgeschützter Attribute und in Validierungsregeln mit Schweregrad *Warnung*. \`geoAOIContaining(location)\` liefert den Namen des Gebiets, das die Position enthält. Beide Funktionen arbeiten auch offline in **Arena Mobile**.

Vielen Dank an **[ASSEDEV Alerte Environnement](https://assedev.fr)** für die Anregung.`,
    },
    dataQueryTotals: {
      title: 'Gesamtsummen und Prozentwerte im Daten-Explorer',
      description: `Öffnen Sie unter **Daten → Explorer** im Modus **Aggregiert** mit einem einzelnen Messwert (z. B. Summe des Baumvolumens nach Art) das Menü **Ansicht** und wählen Sie **Gesamtsumme und Prozentsatz anzeigen**. Jede Zeile zeigt ihren Anteil an der Gesamtsumme; unten wird eine Zeile **Gesamt** ergänzt.

Auch die Optionen **Namen anzeigen** und **Codes anzeigen** befinden sich im Menü **Ansicht**.`,
    },
    mapWorkspace: {
      title: 'Ein neuer Kartenarbeitsbereich',
      description: `**Daten → Karte** besitzt ein neues Layout: oben die Menüs **Basiskarte**, **Daten hinzufügen**, **Anzeige** und **Werkzeuge** sowie ein Suchfeld für Koordinaten und Datensatzschlüssel; seitlich die Reiter **Ebenen**, **Datensätze** und **Legende**; unten eine Statusleiste mit Zeigerkoordinaten und Maßstab.

Durchsuchen Sie Datensätze auf der Karte, fügen Sie eigene Dateien (KML, Shapefile, GeoJSON) oder WMS-/WMTS-Dienste hinzu, messen Sie Entfernungen und Flächen und erstellen Sie Bildschirmfotos.`,
    },
    dataMatrixExport: {
      title: 'Daten als Matrix exportieren',
      description: `Wählen Sie unter **Daten → Explorer** eine mehrfache Entität aus (z. B. die Arten jedes Datensatzes), klicken Sie auf **Exportieren** und wählen Sie **Exportieren als: Datenmatrix**. Sie erhalten eine Tabelle mit einer Zeile pro Art (oder anderem Attribut), einer Spalte pro Datensatz und dem ausgewählten Wert in den Zellen (z. B. Deckung).

Dieses Format wird von Vegetationsanalysewerkzeugen wie **Turboveg**, **Juice** und **Synbiosys** benötigt. Setzen Sie im Explorer einen Filter, um nur bestimmte Datensätze zu exportieren.`,
    },
    mobilePreview: {
      title: 'Erhebungsvorschau in Arena Mobile',
      description: `Öffnen Sie im Formular-Designer das Menü neben **Vorschau** und wählen Sie **Vorschau (Mobilgerät)**, um den Erhebungsentwurf so auszuprobieren, wie er in **Arena Mobile** auf einem Smartphone oder Tablet im Hoch- oder Querformat erscheint.

Die Vorschau läuft im Browser; einige Funktionen eines echten Geräts, etwa Karten und Kamera, sind nicht verfügbar.`,
    },
    requiredIf: {
      title: 'Bedingt erforderliche Attribute',
      description: `Wählen Sie im Formular-Designer im Reiter **Validierungen** eines Attributs **Erforderlich, wenn Bedingung erfüllt ist** und geben Sie die Bedingung ein. Das Attribut ist nur erforderlich, wenn die Bedingung wahr ist.

Bei der Datenerfassung wird der Fehler „Wert erforderlich“ nur angezeigt, wenn die Bedingung erfüllt ist.`,
    },
    themeSelector: {
      title: 'Helles und dunkles Design',
      description:
        'Verwenden Sie das Menü **Design** in der Kopfzeile (auch auf der Anmeldeseite), um zwischen **Hell** und **Dunkel** zu wechseln oder der **Systemeinstellung** zu folgen.',
    },
    surveyCompare: {
      title: 'Erhebungen vergleichen und aktualisieren',
      description: `Verwenden Sie im **Dashboard** die Option **Erweiterte Funktionen → Mit Datei vergleichen/aktualisieren**, um diese Erhebung mit einer von einem anderen Arena-Server (z. B. Testserver) exportierten oder einer anderen Erhebung auf diesem Server zu vergleichen.

Prüfen Sie die Unterschiede und wenden Sie nur ausgewählte Änderungen an. Sie werden bis zur Veröffentlichung der Erhebung als Entwurf gespeichert.`,
    },
    usersBackup: {
      title: 'Benutzer sichern und wiederherstellen',
      description: `Verwenden Sie unter **Benutzer** die Funktion **Sichern/Wiederherstellen**, um alle Benutzer einschließlich ihrer Erhebungsrollen und Benutzergruppen zu exportieren und auf einem anderen Arena-Server wiederherzustellen.

Vor der Wiederherstellung können Sie für jeden Benutzer die gewünschte Aktion auswählen.`,
    },
    samplingPointDataWhisp: {
      title: 'Whisp-Analyse von Stichprobenpunkten',
      description: `Verwenden Sie in der Kategorie **Stichprobenpunktdaten** die Funktion **Whisp-Analyse erzeugen**, um alle Positionen der Stichprobenpunkte mit **Open Foris Whisp** zu analysieren.

Die Analyse läuft im Hintergrund; die Ergebnisse werden in einer neuen Kategorie gespeichert.`,
    },
    dashboardUpgrade: {
      title: 'Ein neues Dashboard',
      description:
        'Das **Dashboard** hat ein neues Erscheinungsbild: Datensätze und Mitwirkende auf einen Blick, eine Karte der erhobenen Daten und die zeitliche Entwicklung der hinzugefügten Datensätze.',
    },
    clearNonApplicableValues: {
      title: 'Nicht mehr relevante Werte werden gelöscht',
      description: `Wenn eine Änderung bei der Datenerfassung dazu führt, dass andere Felder nicht mehr relevant sind, werden deren Werte nach Ihrer Bestätigung gelöscht.

Erhebungsadministratoren können das bisherige Verhalten mit **Werte nicht relevanter Attribute beibehalten** unter **Erhebungsinformationen → Sicherheit** aktivieren.`,
    },
    systemLogs: {
      title: 'Systemprotokolle',
      description:
        'Verfolgen Sie unter **Systemverwaltung → Systemprotokolle** die Serverprotokolle live und filtern Sie nach Text und Protokollstufe.',
    },
    dataQueryAiGenerate: {
      title: 'Daten-Explorer-Abfragen mit KI erstellen',
      description: `Beschreiben Sie im **Daten-Explorer** in Alltagssprache, nach welchen Daten Sie suchen (z. B. *„Anzahl der Bäume nach Art in jeder Provinz“*), und lassen Sie die KI die Abfrage erstellen.

Beim Speichern einer Abfrage kann die KI außerdem einen Namen und eine Beschreibung vorschlagen.

*Die KI-Funktionen müssen in Ihrem Benutzerprofil aktiviert sein.*`,
    },
    recordPrint: {
      title: 'Datensätze drucken',
      description: `Exportieren Sie einen Datensatz einschließlich Bildern über die PDF-Schaltfläche im Datensatzeditor als druckbares **Word**- oder **PDF**-Dokument.

Sie können zwischen Hoch- und Querformat wählen.`,
    },
    attributeClone: {
      title: 'Attribute im Formular-Designer klonen',
      description:
        'Verwenden Sie im **Formular-Designer** das Menü eines Attributs, um es mit allen Eigenschaften in dieselbe oder eine andere Entität zu **klonen**.',
    },
    odkImport: {
      title: 'Erhebungen und Daten aus ODK importieren',
      description: `Erstellen Sie eine neue Erhebung aus einem **ODK-Formular** (XForm, .xml): Wählen Sie unter **Startseite > Neue Erhebung > Import** als **Quelle** **ODK (.xml)** und klicken Sie auf **Import starten**. Die Fragen des Formulars werden zu Attributen, die Wiederholungen (Repeats) zu mehrfachen Entitäten und die Auswahllisten zu Kategorien, mit den Beschriftungen in allen Sprachen des Formulars. Legen Sie vor der Veröffentlichung die Schlüsselattribute der Stammentität fest und beheben Sie gegebenenfalls die unter **Veröffentlichen** angezeigten Fehler.

Importieren Sie anschließend die mit **ODK Collect** erhobenen Daten unter **Daten > Datenimport > ODK / ODK Collect**: eine .zip-Datei mit einem Ordner pro Übermittlung (ODK-Briefcase-Export). Bereits importierte Übermittlungen werden übersprungen.`,
    },
    positionTracking: {
      title: 'Positionsverfolgung: den im Gelände zurückgelegten Weg aufzeichnen',
      description: `Aktivieren Sie **Positionsverfolgung** auf der Registerkarte **Allgemein** eines einfachen **Geodaten**-Attributs: In **Arena Mobile** ist der Wert des Attributs der Weg, den der Benutzer beim Ausfüllen des Datensatzes zurücklegt, aufgezeichnet durch Verfolgung der Geräteposition.

Der Weg kann nicht manuell bearbeitet werden. Die Option gilt nur für Arena Mobile.`,
    },
    dynamicEnumerator: {
      title: 'Dynamische Aufzählung von Entitäten',
      description:
        'Wählen Sie mit einem **Ausdruck** aus, welche Kategorieelemente die Zeilen einer aufgezählten mehrfachen Entität erzeugen. Beispielsweise erstellt `unique(plot.land_use)` nur für die tatsächlich in den Probeflächen vorkommenden Landnutzungen eine Zeile.',
    },
  },
  noItems: 'Keine neuen Funktionen vorhanden.',
  showChangelog: 'Alle Änderungen und Korrekturen (Änderungsprotokoll)',
  since: 'Seit Version {{version}}',
  slideCounter: '{{current}} von {{total}}',
  title: 'Neuigkeiten in Arena',
}
