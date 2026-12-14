export default {
  accessRequestDate: 'Datum zahtjeva za pristup',
  confirmUserWillBeSystemAdmin: 'Korisnik će biti sistemski administrator. Nastaviti?',
  copyInvitationLink: 'Kopiraj link pozivnice u međuspremnik',
  copyInvitationLinkConfirmMessage: `Ako pozvani korisnik nije primio nijednu e-poruku na adresu {{email}},
možete kopirati link pozivnice u međuspremnik i podijeliti ga sa njim na druge načine.

Kopirati link pozivnice u međuspremnik?`,
  copyPasswordResetLink: 'Kopirati link za ponovno postavljanje lozinke u međuspremnik?',
  copyPasswordResetLinkConfirmMessage: `Ako je korisnik zatražio ponovno postavljanje lozinke, ali nije primio nijednu e-poruku na adresu {{email}},
možete kopirati link za ponovno postavljanje lozinke u međuspremnik i podijeliti ga sa njim na druge načine.

Kopirati link za ponovno postavljanje lozinke u međuspremnik?`,
  editSurveyUserExtraPropsForUser: 'Uredi dodatna svojstva korisnika istraživanja za korisnika "{{userName}}"',
  inviteUser: 'Pozovi',
  invitationExpiredClickToSendAgainTheInvitation: 'Pozivnica je istekla: kliknite da ponovo pošaljete pozivnicu',
  invitationLinkCopiedToClipboard: 'Link pozivnice je kopiran u međuspremnik',
  invitedBy: 'Pozvao/la',
  invitedDate: 'Datum poziva',
  lastLogin: 'Posljednja prijava',
  moreThan30DaysAgo: 'Prije više od 30 dana',
  notAcceptedYet: 'Pozivnica još nije prihvaćena',
  passwordResetLinkCopiedToClipboard: 'Link za ponovno postavljanje lozinke je kopiran u međuspremnik',
  passwordResetLink: 'Link za ponovno postavljanje lozinke',
  registered: 'Registrovan',
  registrationCompleted: 'Registracija završena',
  signInMethods: {
    title: 'Načini prijave',
    password: 'Lozinka',
    passwordSet: 'Postavljena',
    passwordNotSet: 'Nije postavljena: prijava putem spoljnog provajdera',
    setPassword: 'Postavi lozinku',
    linkWith: 'Poveži {{provider}}',
    unlink: 'Ukloni vezu',
    lastUsed: 'poslednja upotreba {{date}}',
    lastMethodHint: 'Postavite lozinku ili povežite drugog provajdera pre uklanjanja poslednjeg načina prijave.',
    unlinkConfirm: 'Ukloniti vezu sa {{provider}}? Više neće moći da se koristi za prijavu na ovaj nalog.',
    unlinkLastMethodConfirm:
      'Ukloniti vezu sa {{provider}}? To je poslednji način prijave ovog korisnika: moći će ponovo da pristupi samo putem "Zaboravili ste lozinku?".',
    linked: 'Provajder je povezan sa vašim nalogom.',
    unlinked: 'Veza sa provajderom je uklonjena.',
  },
  profile: {
    sectionsNav: 'Odjeljci profila',
    newUser: 'Novi korisnik',
    changePicture: 'Promijeni sliku',
    profilePicture: 'Slika profila',
    unsavedChanges: 'Imate nesačuvane izmjene',
    invitationExpired: 'Pozivnica je istekla prije nego što ju je korisnik prihvatio.',
    invitationExpiredShort: 'Pozivnica je istekla',
    systemAdminDescription: 'Potpun pristup svim istraživanjima i upravljanju korisnicima.',
    surveyManagerDescription: 'Može da kreira nova istraživanja.',
    twoFactorDescription: 'Uređaji koji generišu verifikacione kodove koji se traže pri prijavi.',
    notifyOnUserAccessRequestDescription: 'Pošalji mi e-poruku kada neko zatraži pristup Areni.',
    notifyOnUserSelfRegistrationDescription: 'Pošalji mi imejl kada neko napravi nalog u Arena.',
    removeFromSurveyDescription: 'Korisnik više neće imati pristup istraživanju "{{survey}}".',
    sections: {
      personal: 'Lični podaci',
      personalDescription: 'Kako korisnika vide drugi korisnici.',
      personalDescriptionOwn: 'Kako vas vide drugi korisnici.',
      access: 'Pristup i dozvole',
      accessDescription: 'Šta korisnik može da radi u trenutnom istraživanju i u Areni.',
      security: 'Prijava i bezbjednost',
      securityDescription: 'Načini na koje korisnik može da se prijavi u Arenu.',
      securityDescriptionOwn: 'Načini na koje možete da se prijavite u Arenu i zaštitite svoj nalog.',
      integrations: 'Integracije',
      integrationsDescription: 'Vaši lični ključevi za servise mapa.',
      aiFeaturesDescription: 'AI pomoć u Areni i AI provajder koji se koristi za vaše zahtjeve.',
      notificationsDescription: 'E-poruke koje vam Arena šalje.',
      activity: 'Aktivnost prijavljivanja',
      activityDescription: 'Gde i kada se vaš nalog koristi: otvorene sesije i prijave u poslednjih 90 dana.',
    },
  },
  signInActivity: {
    sessions: 'Otvorene sesije ({{count}})',
    signIns: 'Poslednje prijave ({{count}})',
    noSessions: 'Nema otvorenih sesija.',
    noSignIns: 'Još nema zabeleženih prijava.',
    lastActivity: 'Poslednja aktivnost: {{date}}',
    emailAndPassword: 'E-pošta i lozinka',
    unknownApp: 'Nepoznata aplikacija',
    browser: 'Pregledač',
    operatingSystem: 'Operativni sistem',
    device: 'Uređaj',
    loadError: 'Aktivnost prijavljivanja nije moguće učitati.',
    retentionInfo: 'Prijave se čuvaju 90 dana. Zemlja je procenjena na osnovu IP adrese.',
    ipGeolocationCredit: 'IP geolokacija: DB-IP',
  },
  prefs: {
    title: 'Postavke obavještenja',
    notifyOnUserAccessRequest: 'Novi zahtjevi korisnika za pristup',
    notifyOnUserSelfRegistration: 'Nove samostalne registracije korisnika',
  },
  roleInCurrentSurvey: 'Uloga u trenutnom istraživanju',
  roleInSurvey: 'Uloga u istraživanju',
  filterPlaceholder: 'Filtriraj po imenu ili e-mail adresi',
  surveyName: 'Naziv istraživanja',
  surveyExtraProp: {
    label: 'Dodatno svojstvo istraživanja',
    label_few: 'Dodatna svojstva istraživanja',
    label_other: 'Dodatna svojstva istraživanja',
  },
  surveysDraft: 'Istraživanja (nacrt)',
  surveysPublished: 'Istraživanja (objavljena)',
  userRemovedFromSurveyGoToSurveysRequired: `Uklonjeni ste iz ovog istraživanja.
Pritisnite Idi na istraživanja da otvorite listu istraživanja.`,
  userRoleUpdatedRefreshRequired: `Vaša uloga u ovom istraživanju je ažurirana.
$t(common.pressRefreshToReloadPage)`,
  userGroup: {
    new: 'Nova grupa',
    edit: 'Uredi grupu',
    name: 'Naziv',
    label: 'Oznaka',
    qualifier: 'Kvalifikator {{index}}',
    qualifier_few: 'Kvalifikatori',
    qualifier_other: 'Kvalifikatori',
    qualifierKey: 'Ključ',
    qualifierValue: 'Vrijednost',
    addQualifier: 'Dodaj kvalifikator',
    members: 'Članovi',
    addMember: 'Dodaj člana',
    noMembers: 'Još nema članova',
    memberAlreadyInGroup: 'Trenutno u grupi "{{groupName}}"',
    tabs: {
      groups: 'Korisničke grupe',
      assignments: 'Dodjele grupa',
      report: 'Izvještaj o članovima',
    },
    memberName: 'Ime člana',
    memberEmail: 'E-mail člana',
    memberRole: 'Uloga u istraživanju',
    memberStatus: 'Status',
    status: {
      INVITED: 'Pozvan',
      ACCEPTED: 'Prihvaćeno',
      FORCE_CHANGE_PASSWORD: 'Potrebna promjena lozinke',
    },
    unassigned: 'Nedodijeljeni',
    confirmDelete: 'Obrisati grupu "{{name}}"? Njeni članovi će postati nedodijeljeni. Nastaviti?',
    deleteConfirmed: 'Grupa "{{name}}" je obrisana',
    saveConfirmed: 'Grupa "{{name}}" je sačuvana',
    confirmReassign: '{{userName}} je trenutno u grupi "{{groupName}}". Premjestiti ga/je u ovu grupu?',
    notFound: 'Grupa nije pronađena',
    readableGroups: 'Može da pregleda zapise grupa',
    readableGroupsInfo:
      'Članovi ove grupe mogu da pregledaju, izvoze i preuzimaju (i u Arena Mobile) zapise izabranih grupa, ali ne mogu da ih mijenjaju',
  },
  updateUserConfirmation: 'Korisnik {{name}} je ažuriran',
  userNotInvitedToAnySurvey: `Korisnik nije pozvan ni u jedno istraživanje`,
  userSurveys: 'Istraživanja korisnika',
  usersBackup: {
    menu: 'Rezervna kopija / Vraćanje',
    backup: 'Napravi rezervnu kopiju korisnika',
    backupTitle: 'Rezervna kopija korisnika',
    backupInfo:
      'Korisnici će biti izvezeni sa svojim ulogama u istraživanjima i korisničkim grupama, kako bi mogli biti vraćeni na drugi Arena server. 2FA uređaji se ne izvoze.',
    exportScope: {
      all: 'Svi korisnici',
      selected: 'Izabrani korisnici ({{count}})',
      emails: 'Korisnici sa ovim e-mail adresama',
      emailsPlaceholder: 'Jedna e-mail adresa po redu (ili odvojene zarezima)',
    },
    includePasswords: 'Uključi lozinke',
    passwordsWarning:
      'Fajl rezervne kopije sadržaće heševe lozinki: čuvajte ga na sigurnom mjestu i obrišite ga nakon upotrebe.',
    restore: 'Vrati korisnike',
    restoreTitle: 'Vrati korisnike iz rezervne kopije',
    restoreInfo: `- Korisnici se uparuju po e-mail adresi
- Uloge u istraživanjima i korisničke grupe uparuju se po nazivu istraživanja i nazivu grupe
- Uloge i korisničke grupe istraživanja koja ne postoje na ovom serveru se zanemaruju
- Nakon pritiska na "Vrati korisnike", možete izabrati šta da uradite sa svakim korisnikom`,
    backupFileInfo: 'Rezervnu kopiju napravio/la {{email}} dana {{date}} (server: {{serverUrl}})',
    passwordsNotIncluded:
      'Lozinke nisu uključene u ovu rezervnu kopiju: novi korisnici moraće ponovo da postave svoju lozinku',
    allNewUsers: 'Svi novi korisnici ({{count}})',
    allExistingUsers: 'Svi postojeći korisnici ({{count}})',
    userStatus: 'Status',
    userActionHeader: 'Radnja',
    userNew: 'Novi',
    userExisting: 'Postojeći',
    userAction: {
      insert: 'Dodaj',
      skip: 'Preskoči',
      updateRoles: 'Ažuriraj uloge u istraživanjima',
      updateAll: 'Ažuriraj uloge u istraživanjima i detalje',
    },
    sysAdmin: 'Sist. admin',
    restorePassword: 'Lozinka',
    restorePasswordInfo:
      'Vrati lozinku sačuvanu u rezervnoj kopiji (samo pri dodavanju korisnika ili ažuriranju njegovih detalja)',
    userActionShort: {
      insert: 'Dodaj',
      skip: 'Preskoči',
      updateRoles: 'Uloge',
      updateAll: 'Uloge + detalji',
    },
    details: {
      survey: 'Istraživanje',
      roleInBackup: 'Uloga u rezervnoj kopiji',
      currentRole: 'Trenutna uloga',
      notFoundInThisServer: '(nije pronađeno na ovom serveru)',
      userGroup: 'Korisnička grupa',
      inBackup: 'U rezervnoj kopiji',
      currentMember: 'Trenutni član',
    },
    summaryImported: 'Korisnici vraćeni',
    summary: {
      usersTotal: 'Korisnika u rezervnoj kopiji: {{count}}',
      usersInserted: 'Novih korisnika: {{count}}',
      usersUpdated: 'Ažuriranih korisnika: {{count}}',
      usersSkipped: 'Preskočenih korisnika: {{count}}',
      authGroupsAdded: 'Dodatih uloga u istraživanjima: {{count}}',
      userGroupsAdded: 'Dodatih članstava u korisničkim grupama: {{count}}',
    },
    surveysNotFound: 'Istraživanja nisu pronađena (uloge zanemarene): {{names}}',
    userGroupsNotFound: 'Korisničke grupe nisu pronađene (članstva zanemarena): {{names}}',
  },
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Prihvaćeno',
      CREATED: 'Na čekanju',
      SELF_REGISTERED: 'Samostalno registrovan',
    },
    acceptedBy: 'Prihvatio',
    dateAccepted: 'Datum prihvatanja',
    createdSurvey: 'Kreirano istraživanje',
    registrationComplete: 'Registracija završena',
    acceptRequest: {
      accept: 'Prihvati',
      acceptRequestAndCreateSurvey: 'Prihvati zahtjev i kreiraj istraživanje',
      confirmAcceptRequestAndCreateSurvey:
        'Prihvatiti zahtjev za pristup za **{{email}}** sa ulogom **{{role}}** i kreirati novo istraživanje **{{surveyName}}**?',
      error: 'Greška pri prihvatanju zahtjeva za pristup: {{error}}',
      requestAcceptedSuccessfully: 'Zahtjev za pristup je uspješno prihvaćen. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Po potrebi izmijenite naziv i oznaku istraživanja)',
      surveyName: 'Naziv istraživanja',
      newSurvey: 'Novo istraživanje',
      requestDetails: 'Detalji zahteva',
      template: 'Šablon',
    },
  },
  userView: {
    scale: 'Razmjera',
    rotate: 'Rotiraj',
    dragAndDrop: 'Otpustite sliku iznad ili',
    upload: 'Otpremi',
    remove: 'Ukloniti profilnu sliku?',
    sendNewInvitation: 'Pošalji novu pozivnicu',
    removeFromSurvey: 'Ukloni iz istraživanja',
    confirmRemove: 'Da li ste sigurni da želite da korisniku {{user}} oduzmete pristup istraživanju {{survey}}?',
    removeUserConfirmation: 'Korisnik {{user}} je uklonjen iz istraživanja {{survey}}',
    maxSurveysUserCanCreate: 'Maksimalan broj istraživanja koje korisnik može kreirati',
    preferredUILanguage: {
      label: 'Željeni jezik interfejsa',
      auto: 'Automatski otkriven ({{detectedLanguage}})',
    },
    newPassword: 'Lozinka',
    confirmPassword: 'Potvrdite lozinku',
    manageTwoFactorDevices: {
      label: 'Upravljaj 2FA',
      title: 'Upravljanje uređajima za dvofaktorsku autentifikaciju',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'Promjena lozinke za korisnika: {{user}}',
    oldPassword: 'Stara lozinka',
    newPassword: 'Nova lozinka',
    confirmPassword: 'Potvrdite novu lozinku',
    changePassword: 'Promijeni lozinku',
    passwordChangedSuccessfully: 'Lozinka je uspješno promijenjena!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Niste ovlašćeni da mijenjate lozinku drugog korisnika',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Pozvati korisnika {{email}} kao administratora sistema?',
    confirmInviteSystemAdmin_few: 'Pozvati korisnike {{email}} kao administratore sistema?',
    confirmInviteSystemAdmin_other: 'Pozvati korisnike {{email}} kao administratore sistema?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(usersView:userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `Broj preskočenih adresa: {{skppedEmailsCount}} (već su ranije pozvane u ovo istraživanje): {{skippedEmails}}`,
    invalidEmailsWarning: `E-adresa {{emails}} nije dostupna i možda ne postoji. Zadržana je na listi ispod: ispravite je ili uklonite i pokušajte ponovo da pošaljete pozivnicu.`,
    invalidEmailsWarning_few: `E-adrese {{emails}} nisu dostupne i možda ne postoje. Zadržane su na listi ispod: ispravite ih ili uklonite i pokušajte ponovo da pošaljete pozivnice.`,
    invalidEmailsWarning_other: `E-adrese {{emails}} nisu dostupne i možda ne postoje. Zadržane su na listi ispod: ispravite ih ili uklonite i pokušajte ponovo da pošaljete pozivnice.`,
    groupPermissions: {
      label: 'Dozvole',
      systemAdmin: `
        <li>Puna prava pristupa sistemu</li>`,
      surveyManager: `
        <li>Istraživanja:
          <ul>
            <li>kreiranje</li>
            <li>kloniranje</li>
            <li>uređivanje sopstvenih istraživanja</li>
            <li>brisanje sopstvenih istraživanja</li>
          </ul>
        </li>
        <li>Korisnici:
          <ul>
            <li>pozivanje korisnika u sopstvena istraživanja</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Istraživanja:
          <ul>
            <li>kloniranje</li>
            <li>uređivanje sopstvenih istraživanja</li>
            <li>brisanje sopstvenih istraživanja</li>
          </ul>
        </li>
        <li>Korisnici:
          <ul>
            <li>pozivanje korisnika u sopstvena istraživanja</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Istraživanja:
          <ul>
            <li>uređivanje sopstvenih istraživanja</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Podaci:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
            <li>pristup alatu Mapa</li>
          </ul>
        </li>
        <li>Analiza:
          <ul>
            <li>puna prava pristupa svim alatima</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Podaci:
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>pristup alatima za validaciju podataka</li>
        <li>slanje zapisa u fazu „Analiza“</li>`,
      dataEditor: `
        <li>Podaci:
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>dodavanje novih zapisa (sopstvena istraživanja)</li>
        <li>uređivanje postojećih zapisa (sopstvena istraživanja)</li>
        <li>slanje zapisa u fazu „Čišćenje“</li>`,
      surveyGuest: `
        <li>Podaci:
          <ul>
            <li>pregled zapisa (sopstvena istraživanja), bez njihovog uređivanja</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Poruka (opciono)',
    messageInfo: `Poruka će se pojaviti u e-poruci poslatoj korisniku.
Može biti običan tekst ili Markdown jezik (https://www.markdownguide.org).`,
    sendInvitation: 'Pošalji pozivnicu',
    surveyNotPublishedWarning: `**Upozorenje**: istraživanje nije objavljeno.
      Korisnici se mogu pozvati samo sa ulogama ***$t(auth:authGroups.systemAdmin.label)*** i ***$t(auth:authGroups.surveyAdmin.label)***.
      Ako želite da pozovete korisnike sa drugim ulogama, prvo morate objaviti istraživanje.`,
    typeEmail: 'Unesite e-adresu, zatim pritisnite dugme Dodaj',
  },
  user: {
    mapApiKeys: {
      title: 'API ključevi za mape',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Ovaj API ključ je važeći',
      keyIsNotCorrect: 'Ovaj API ključ NIJE važeći',
    },
    title: 'Titula',
    titleValues: {
      mr: 'G.',
      ms: 'Gđa',
      preferNotToSay: 'Ne želim da se izjasnim',
    },
  },
}
