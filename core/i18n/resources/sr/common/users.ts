export default {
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

    $t(userInviteView.skippedEmailsNotice)`,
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
        $t(userInviteView.groupPermissions.dataAnalyst)`,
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
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Istraživanja:
          <ul>
            <li>uređivanje sopstvenih istraživanja</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Podaci:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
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
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>pristup alatima za validaciju podataka</li>
        <li>slanje zapisa u fazu „Analiza“</li>`,
      dataEditor: `
        <li>Podaci:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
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
