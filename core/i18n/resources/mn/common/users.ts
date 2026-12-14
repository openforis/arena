export default {
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Хүлээн авсан',
      CREATED: 'Хүлээгдэж байна',
      SELF_REGISTERED: 'Өөрөө бүртгүүлсэн',
    },
    acceptedBy: 'Зөвшөөрсөн',
    dateAccepted: 'Зөвшөөрсөн огноо',
    createdSurvey: 'Үүсгэсэн судалгаа',
    registrationComplete: 'Бүртгэл дууссан',
    acceptRequest: {
      accept: 'Хүлээн авах',
      acceptRequestAndCreateSurvey: 'Хүсэлтийг хүлээн авч судалгаа үүсгэх',
      confirmAcceptRequestAndCreateSurvey:
        '**{{email}}**-ийн хандалтын хүсэлтийг **{{role}}**-ын хувиар хүлээн авч, **{{surveyName}}** гэсэн шинэ судалгаа үүсгэх үү?',
      error: 'Хандалтын хүсэлтийг хүлээн авахад алдаа гарлаа: {{error}}',
      requestAcceptedSuccessfully: 'Хандалтын хүсэлтийг амжилттай хүлээн авлаа. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Судалгааны нэр, шошгыг шаардлагатай бол өөрчлөх)',
      surveyName: 'Судалгааны нэр',
      newSurvey: 'Шинэ судалгаа',
      requestDetails: 'Хүсэлтийн дэлгэрэнгүй',
      template: 'Загвар',
    },
  },
  userView: {
    scale: 'Хэмжээс',
    rotate: 'Эргүүлэх',
    dragAndDrop: 'Зургийг дээр нь чирж оруулах эсвэл',
    upload: 'байршуулахын тулд энд дарна уу',
    remove: 'Профайл зургийг устгах уу?',
    sendNewInvitation: 'Шинэ урилга илгээх',
    removeFromSurvey: 'Судалгаанаас хасах',
    confirmRemove: 'Та {{user}}-г {{survey}} судалгаанаас хасахдаа итгэлтэй байна уу?',
    removeUserConfirmation: 'Хэрэглэгч {{user}} нь {{survey}} судалгаанаас хасагдсан',
    maxSurveysUserCanCreate: 'Хэрэглэгчийн үүсгэх боломжтой хамгийн их судалгааны тоо',
    preferredUILanguage: {
      label: 'Хэрэглэгчийн интерфэйсийн хүссэн хэл',
      auto: 'Автоматаар илрүүлсэн ({{detectedLanguage}})',
    },
    newPassword: 'Нууц үг',
    confirmPassword: 'Нууц үгээ баталгаажуулах',
    manageTwoFactorDevices: {
      label: '2FA удирдах',
      title: 'Хоёр хүчин зүйлийн баталгаажуулалтын төхөөрөмжүүдийг удирдах',
    },
  },
  userPasswordChangeView: {
    changingPasswordForUser: 'Хэрэглэгчийн нууц үг солих: {{user}}',
    oldPassword: 'Хуучин нууц үг',
    newPassword: 'Шинэ нууц үг',
    confirmPassword: 'Шинэ нууц үгээ баталгаажуулах',
    changePassword: 'Нууц үг солих',
    passwordChangedSuccessfully: 'Нууц үг амжилттай солигдлоо!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Та өөр хэрэглэгчийн нууц үгийг солих эрхгүй байна',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Хэрэглэгч {{email}}-г Систем Администратороор урих уу?',
    confirmInviteSystemAdmin_other: 'Хэрэглэгч {{email}}-г Систем Администратороор урих уу?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} хаяг алгассан (тэдгээр нь энэ судалгаанд өмнө нь уригдсан байсан): {{skippedEmails}}`,
    invalidEmailsWarning:
      '{{emails}} имэйл хаягт хүрч чадсангүй, энэ хаяг байхгүй байж магадгүй. Үүнийг доорх жагсаалтад үлдээсэн: засах эсвэл устгаад дахин урьж үзнэ үү.',
    invalidEmailsWarning_other:
      '{{emails}} имэйл хаягуудад хүрч чадсангүй, эдгээр хаяг байхгүй байж магадгүй. Тэдгээрийг доорх жагсаалтад үлдээсэн: засах эсвэл устгаад дахин урьж үзнэ үү.',
    groupPermissions: {
      label: 'Эрхүүд',
      systemAdmin: `
        <li>Системийн бүрэн хандалтын эрх</li>`,
      surveyManager: `
        <li>Судалгаанууд:
          <ul>
            <li>үүсгэх</li>
            <li>хувилах</li>
            <li>өөрийн судалгааг засах</li>
            <li>өөрийн судалгааг устгах</li>
          </ul>
        </li>
        <li>Хэрэглэгчид:
          <ul>
            <li>өөрийн судалгаанд хэрэглэгч урих</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Судалгаанууд:
          <ul>
            <li>хувилах</li>
            <li>өөрийн судалгааг засах</li>
            <li>өөрийн судалгааг устгах</li>
          </ul>
        </li>
        <li>Хэрэглэгчид:
          <ul>
            <li>өөрийн судалгаанд хэрэглэгч урих</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Судалгаанууд:
          <ul>
            <li>өөрийн судалгааг засах</li>
          </ul>
        </li>
        $t(userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Өгөгдөл:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
            <li>Газрын зургийн хэрэгсэлд хандах</li>
          </ul>
        </li>
        <li>Шинжилгээ:
          <ul>
            <li>бүх хэрэгсэлд бүрэн хандалтын эрх</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Өгөгдөл:
          <ul>
            $t(userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(userInviteView.groupPermissions.dataEditorData)
        <li>өгөгдлийн баталгаажуулалтын хэрэгсэлд хандах</li>
        <li>бичлэгүүдийг "Шинжилгээ" үе шат руу илгээх</li>`,
      dataEditor: `
        <li>Өгөгдөл:
          <ul>$t(userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>шинэ бичлэг нэмэх (өөрийн судалгаанууд)</li>
        <li>одоо байгаа бичлэгүүдийг засах (өөрийн судалгаанууд)</li>
        <li>бичлэгүүдийг "Цэвэрлэгээ" үе шат руу илгээх</li>`,
      surveyGuest: `
        <li>Өгөгдөл:
          <ul>
            <li>бичлэгүүдийг харах (өөрийн судалгаанууд), засах эрхгүй</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Мессеж (заавал биш)',
    messageInfo: `Мессеж нь хэрэглэгч рүү илгээгдсэн имэйлд харагдана.
Энэ нь энгийн текст эсвэл Markdown хэл байж болно (https://www.markdownguide.org).`,
    sendInvitation: 'Урилга илгээх',
    surveyNotPublishedWarning: `**Анхааруулга**: судалгаа нийтлэгдээгүй байна.
      Хэрэглэгчдийг зөвхөн ***$t(auth:authGroups.systemAdmin.label)*** болон ***$t(auth:authGroups.surveyAdmin.label)*** үүргээр урих боломжтой.
      Хэрэв та өөр үүрэгтэй хэрэглэгчдийг урихыг хүсвэл эхлээд судалгаагаа нийтлэх хэрэгтэй.`,
    typeEmail: 'Имэйл хаягийг бичээд, Нэмэх товчийг дарна уу',
  },
  user: {
    mapApiKeys: {
      title: 'Газрын зураг API түлхүүрүүд',
      mapProviders: {
        planet: 'Планет',
      },
      keyIsCorrect: 'Энэ API түлхүүр хүчинтэй',
      keyIsNotCorrect: 'Энэ API түлхүүр ХҮЧИНГҮЙ',
    },
    title: 'Цол',
    titleValues: {
      mr: 'Ноён',
      ms: 'Хатагтай',
      preferNotToSay: 'Хэлэхгүй байхыг хүсэж байна',
    },
  },
}
