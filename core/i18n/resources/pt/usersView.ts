export default {
  accessRequestDate: 'Data da solicitação de acesso',
  confirmUserWillBeSystemAdmin: 'O usuário será administrador do sistema. Continuar?',
  copyInvitationLink: 'Copiar link de convite para a área de transferência',
  copyInvitationLinkConfirmMessage: `Se o usuário convidado não tiver recebido emails no endereço {{email}},
você pode copiar o link do convite para a área de transferência e compartilhá-lo por outros meios.

Copiar o link de convite para a área de transferência?`,
  copyPasswordResetLink: 'Copiar link de redefinição de senha para a área de transferência?',
  copyPasswordResetLinkConfirmMessage: `Se o usuário tiver redefinido a senha, mas não tiver recebido emails no endereço {{email}},
você pode copiar o link de redefinição de senha para a área de transferência e compartilhá-lo por outros meios.

Copiar o link de redefinição de senha para a área de transferência?`,
  editSurveyUserExtraPropsForUser: 'Editar propriedades extras do usuário no inventário para "{{userName}}"',
  filterPlaceholder: 'Filtrar por nome ou email',
  invitationExpiredClickToSendAgainTheInvitation: 'Convite expirado: clique para enviar o convite novamente',
  invitationLinkCopiedToClipboard: 'Link de convite copiado para a área de transferência',
  invitedBy: 'Convidado por',
  invitedDate: 'Data do convite',
  inviteUser: 'Convidar',
  lastLogin: 'Último login',
  moreThan30DaysAgo: 'Há mais de 30 dias',
  notAcceptedYet: 'Convite ainda não aceito',
  passwordResetLink: 'Link de redefinição de senha',
  passwordResetLinkCopiedToClipboard: 'Link de redefinição de senha copiado para a área de transferência',
  prefs: {
    title: 'Preferências de notificação',
    notifyOnUserAccessRequest: 'Novas solicitações de acesso de usuários',
    notifyOnUserSelfRegistration: 'Novos autorregistos de utilizadores',
  },
  profile: {
    sectionsNav: 'Seções do perfil',
    newUser: 'Novo usuário',
    changePicture: 'Alterar foto',
    profilePicture: 'Foto de perfil',
    unsavedChanges: 'Há alterações não salvas',
    invitationExpired: 'O convite expirou antes de o usuário aceitá-lo.',
    invitationExpiredShort: 'Convite expirado',
    systemAdminDescription: 'Acesso total a todos os inventários e à gestão de usuários.',
    surveyManagerDescription: 'Pode criar novos inventários.',
    twoFactorDescription: 'Dispositivos que geram os códigos de verificação pedidos no início de sessão.',
    notifyOnUserAccessRequestDescription: 'Enviar-me um email quando alguém solicitar acesso ao Arena.',
    notifyOnUserSelfRegistrationDescription: 'Enviar-me um e-mail quando alguém criar uma conta no Arena.',
    removeFromSurveyDescription: 'O usuário deixará de ter acesso ao inventário "{{survey}}".',
    sections: {
      personal: 'Informações pessoais',
      personalDescription: 'Como o usuário aparece para os outros usuários.',
      personalDescriptionOwn: 'Como você aparece para os outros usuários.',
      access: 'Acesso e permissões',
      accessDescription: 'O que o usuário pode fazer no inventário atual e no Arena.',
      security: 'Início de sessão e segurança',
      securityDescription: 'Formas de o usuário entrar no Arena.',
      securityDescriptionOwn: 'Formas de entrar no Arena e proteger a sua conta.',
      integrations: 'Integrações',
      integrationsDescription: 'As suas chaves pessoais para os serviços de mapas.',
      aiFeaturesDescription: 'Assistência de IA no Arena e o provedor de IA usado para os seus pedidos.',
      notificationsDescription: 'Emails que o Arena envia para você.',
      activity: 'Atividade de início de sessão',
      activityDescription:
        'Onde e quando a sua conta é usada: sessões abertas e inícios de sessão dos últimos 90 dias.',
    },
  },
  registered: 'Registrado',
  registrationCompleted: 'Registro concluído',
  roleInCurrentSurvey: 'Função no inventário atual',
  roleInSurvey: 'Função no inventário',
  signInActivity: {
    sessions: 'Sessões abertas ({{count}})',
    signIns: 'Últimos inícios de sessão ({{count}})',
    noSessions: 'Nenhuma sessão aberta.',
    noSignIns: 'Ainda não há inícios de sessão registrados.',
    lastActivity: 'Última atividade: {{date}}',
    emailAndPassword: 'E-mail e senha',
    unknownApp: 'Aplicativo desconhecido',
    browser: 'Navegador',
    operatingSystem: 'Sistema operacional',
    device: 'Dispositivo',
    loadError: 'Não foi possível carregar a atividade de início de sessão.',
    retentionInfo: 'Os inícios de sessão são mantidos por 90 dias. País estimado a partir do endereço IP.',
    ipGeolocationCredit: 'Geolocalização IP por DB-IP',
  },
  signInMethods: {
    title: 'Métodos de início de sessão',
    password: 'Palavra-passe',
    passwordSet: 'Definida',
    passwordNotSet: 'Não definida: entra com um fornecedor externo',
    setPassword: 'Definir uma palavra-passe',
    linkWith: 'Associar {{provider}}',
    unlink: 'Desassociar',
    lastUsed: 'última utilização {{date}}',
    lastMethodHint:
      'Defina uma palavra-passe ou associe outro fornecedor antes de desassociar o último método de início de sessão.',
    unlinkConfirm: 'Desassociar {{provider}}? Deixará de poder ser usado para entrar nesta conta.',
    unlinkLastMethodConfirm:
      'Desassociar {{provider}}? É o último método de início de sessão deste utilizador: só poderá voltar a entrar com "Esqueceu a palavra-passe?".',
    linked: 'Fornecedor associado à sua conta.',
    unlinked: 'Fornecedor desassociado.',
  },
  surveyExtraProp: {
    label: 'Propriedade extra do inventário',
    label_other: 'Propriedades extras do inventário',
  },
  surveyName: 'Nome do inventário',
  surveysDraft: 'Inventários (rascunho)',
  surveysPublished: 'Inventários (publicados)',
  updateUserConfirmation: 'Usuário {{name}} foi atualizado',
  user: {
    mapApiKeys: {
      title: 'Chaves de API de mapa',
      mapProviders: {
        planet: 'Planet',
      },
      keyIsCorrect: 'Esta chave de API é válida',
      keyIsNotCorrect: 'Esta chave de API NÃO é válida',
    },
    title: 'Título',
    titleValues: {
      mr: 'Mr',
      ms: 'Ms',
      preferNotToSay: 'Prefiro não informar',
    },
  },
  userGroup: {
    new: 'Novo grupo',
    edit: 'Editar grupo',
    name: 'Nome',
    label: 'Rótulo',
    qualifier: 'Qualificador {{index}}',
    qualifier_other: 'Qualificadores',
    qualifierKey: 'Chave',
    qualifierValue: 'Valor',
    addQualifier: 'Adicionar qualificador',
    members: 'Membros',
    addMember: 'Adicionar membro',
    noMembers: 'Ainda não há membros',
    memberAlreadyInGroup: 'Atualmente em "{{groupName}}"',
    tabs: {
      groups: 'Grupos de usuários',
      assignments: 'Atribuição de grupos',
      report: 'Relatório de membros',
    },
    memberName: 'Nome do membro',
    memberEmail: 'Email do membro',
    memberRole: 'Função no inventário',
    memberStatus: 'Status',
    status: {
      INVITED: 'Convidado',
      ACCEPTED: 'Aceito',
      FORCE_CHANGE_PASSWORD: 'Troca de senha necessária',
    },
    unassigned: 'Não atribuído',
    confirmDelete: 'Excluir o grupo "{{name}}"? Seus membros ficarão não atribuídos. Continuar?',
    deleteConfirmed: 'O grupo "{{name}}" foi excluído',
    saveConfirmed: 'O grupo "{{name}}" foi salvo',
    confirmReassign: '{{userName}} está atualmente no grupo "{{groupName}}". Movê-lo para este grupo?',
    notFound: 'Grupo não encontrado',
    readableGroups: 'Pode ver os registros de',
    readableGroupsInfo:
      'Os membros deste grupo podem ver, exportar e baixar (também no Arena Mobile) os registros dos grupos selecionados, mas não podem editá-los',
  },
  userInviteView: {
    confirmInviteSystemAdmin: 'Convidar o usuário {{email}} como Administrador do Sistema?',
    confirmInviteSystemAdmin_other: 'Convidar os usuários {{email}} como Administradores do Sistema?',
    emailSentConfirmationWithSkippedEmails: `$t(common.emailSentConfirmation)

    $t(usersView:userInviteView.skippedEmailsNotice)`,
    skippedEmailsNotice: `{{skppedEmailsCount}} endereços foram ignorados (já haviam sido convidados para este inventário anteriormente): {{skippedEmails}}`,
    invalidEmailsWarning:
      'O endereço de email {{emails}} não pôde ser alcançado e pode não existir. Ele foi mantido na lista abaixo: corrija-o ou remova-o e tente convidar novamente.',
    invalidEmailsWarning_other:
      'Os endereços de email {{emails}} não puderam ser alcançados e podem não existir. Eles foram mantidos na lista abaixo: corrija-os ou remova-os e tente convidar novamente.',
    groupPermissions: {
      label: 'Permissões',
      systemAdmin: `
        <li>Acesso completo ao sistema</li>`,
      surveyManager: `
        <li>Inventários: 
          <ul>
            <li>criar</li>
            <li>clonar</li>
            <li>editar inventários próprios</li>
            <li>excluir inventários próprios</li>
          </ul>
        </li>
        <li>Usuários:
          <ul>
            <li>convidar usuários para inventários próprios</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyAdmin: `
        <li>Inventários: 
          <ul>
            <li>clonar</li>
            <li>editar inventários próprios</li>
            <li>excluir inventários próprios</li>
          </ul>
        </li>
        <li>Usuários:
          <ul>
            <li>convidar usuários para inventários próprios</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      surveyEditor: `
        <li>Inventários: 
          <ul>
            <li>editar inventários próprios</li>
          </ul>
        </li>
        $t(usersView:userInviteView.groupPermissions.dataAnalyst)`,
      dataAnalyst: `
        <li>Dados: 
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
            <li>acessar ferramenta de mapa</li>
          </ul>
        </li>
        <li>Análise:
          <ul>
            <li>acesso completo a todas as ferramentas</li>
          </ul>
        </li>`,
      dataCleanser: `
        <li>Dados: 
          <ul>
            $t(usersView:userInviteView.groupPermissions.dataCleanserData)
          </ul>
        </li>`,
      dataCleanserData: `
        $t(usersView:userInviteView.groupPermissions.dataEditorData)
        <li>acessar ferramentas de validação de dados</li>
        <li>enviar registros para a fase “Análise”</li>`,
      dataEditor: `
        <li>Dados: 
          <ul>$t(usersView:userInviteView.groupPermissions.dataEditorData)</ul>
        </li>`,
      dataEditorData: `
        <li>adicionar novos registros (inventários próprios)</li>
        <li>editar registros existentes (inventários próprios)</li>
        <li>enviar registros para a fase “Limpeza”</li>`,
      surveyGuest: `
        <li>Dados: 
          <ul>
            <li>visualizar os registros (inventários próprios), sem editá-los</li>
          </ul>
        </li>`,
    },
    messageOptional: 'Mensagem (opcional)',
    messageInfo: `A mensagem aparecerá no email enviado ao usuário. 
  Pode ser texto simples ou linguagem Markdown (https://www.markdownguide.org).`,
    sendInvitation: 'Enviar convite',
    surveyNotPublishedWarning: `**Aviso**: o inventário não está publicado.
      Usuários podem ser convidados apenas com os papéis ***$t(auth:authGroups.systemAdmin.label)*** e ***$t(auth:authGroups.surveyAdmin.label)***.
      Se você quiser convidar usuários com outros papéis, publique o inventário primeiro.`,
    typeEmail: 'Digite um endereço de email e pressione o botão Adicionar',
  },
  userNotInvitedToAnySurvey: `Usuário não foi convidado para nenhum inventário`,
  userPasswordChangeView: {
    changingPasswordForUser: 'Alterando senha do usuário: {{user}}',
    oldPassword: 'Senha antiga',
    newPassword: 'Nova senha',
    confirmPassword: 'Confirmar nova senha',
    changePassword: 'Alterar senha',
    passwordChangedSuccessfully: 'Senha alterada com sucesso!',
    notAuthorizedToChangePasswordOfAnotherUser: 'Você não tem autorização para alterar a senha de outro usuário',
  },
  userRemovedFromSurveyGoToSurveysRequired: `Você foi removido deste inventário.  
Pressione Ir para inventários para abrir a lista de inventários.`,
  userRoleUpdatedRefreshRequired: `Sua função neste inventário foi atualizada.  
$t(common.pressRefreshToReloadPage)`,
  usersAccessRequestView: {
    status: {
      ACCEPTED: 'Aceito',
      CREATED: 'Pendente',
      SELF_REGISTERED: 'Autorregistado',
    },
    acceptedBy: 'Aceito por',
    dateAccepted: 'Data de aceitação',
    createdSurvey: 'Inventário criado',
    registrationComplete: 'Registro concluído',
    acceptRequest: {
      accept: 'Aceitar',
      acceptRequestAndCreateSurvey: 'Aceitar solicitação e criar inventário',
      confirmAcceptRequestAndCreateSurvey:
        'Aceitar a solicitação de acesso de **{{email}}** como **{{role}}** e criar um novo inventário **{{surveyName}}**?',
      error: 'Erro ao aceitar a solicitação de acesso: {{error}}',
      requestAcceptedSuccessfully: 'Solicitação de acesso aceita com sucesso. $t(common.emailSentConfirmation)',
      surveyLabelInitial: '(Altere nome e rótulo do inventário conforme necessário)',
      surveyName: 'Nome do inventário',
      newSurvey: 'Novo inventário',
      requestDetails: 'Detalhes do pedido',
      template: 'Modelo',
    },
  },
  usersBackup: {
    menu: 'Backup / Restaurar',
    backup: 'Backup de usuários',
    backupTitle: 'Backup de usuários',
    backupInfo:
      'Os usuários serão exportados com seus papéis nos inventários e seus grupos de usuários, para que possam ser restaurados em outro servidor Arena. Os dispositivos 2FA não são exportados.',
    exportScope: {
      all: 'Todos os usuários',
      selected: 'Usuários selecionados ({{count}})',
      emails: 'Usuários com estes e-mails',
      emailsPlaceholder: 'Um e-mail por linha (ou separados por vírgulas)',
    },
    includePasswords: 'Incluir senhas',
    passwordsWarning:
      'O arquivo de backup conterá os hashes das senhas: guarde-o em um lugar seguro e exclua-o após o uso.',
    restore: 'Restaurar usuários',
    restoreTitle: 'Restaurar usuários a partir de um backup',
    restoreInfo: `- Os usuários são identificados pelo e-mail
- Os papéis nos inventários e os grupos de usuários são identificados pelo nome do inventário e pelo nome do grupo
- Os papéis e grupos de usuários de inventários que não existem neste servidor são ignorados
- Depois de clicar em "Restaurar usuários", você poderá escolher o que fazer com cada usuário`,
    backupFileInfo: 'Backup gerado por {{email}} em {{date}} (servidor: {{serverUrl}})',
    passwordsNotIncluded: 'As senhas não estão incluídas neste backup: os novos usuários terão que redefinir sua senha',
    allNewUsers: 'Todos os novos usuários ({{count}})',
    allExistingUsers: 'Todos os usuários existentes ({{count}})',
    userStatus: 'Status',
    userActionHeader: 'Ação',
    userNew: 'Novo',
    userExisting: 'Existente',
    userAction: {
      insert: 'Adicionar',
      skip: 'Ignorar',
      updateRoles: 'Atualizar papéis nos inventários',
      updateAll: 'Atualizar papéis nos inventários e dados',
    },
    sysAdmin: 'Admin. sist.',
    restorePassword: 'Senha',
    restorePasswordInfo:
      'Restaurar a senha armazenada no backup (apenas ao adicionar o usuário ou atualizar seus dados)',
    userActionShort: {
      insert: 'Adicionar',
      skip: 'Ignorar',
      updateRoles: 'Papéis',
      updateAll: 'Papéis + dados',
    },
    details: {
      survey: 'Inventário',
      roleInBackup: 'Papel no backup',
      currentRole: 'Papel atual',
      notFoundInThisServer: '(não encontrado neste servidor)',
      userGroup: 'Grupo de usuários',
      inBackup: 'No backup',
      currentMember: 'Membro atual',
    },
    summaryImported: 'Usuários restaurados',
    summary: {
      usersTotal: 'Usuários no backup: {{count}}',
      usersInserted: 'Novos usuários: {{count}}',
      usersUpdated: 'Usuários atualizados: {{count}}',
      usersSkipped: 'Usuários ignorados: {{count}}',
      authGroupsAdded: 'Papéis nos inventários adicionados: {{count}}',
      userGroupsAdded: 'Associações a grupos de usuários adicionadas: {{count}}',
    },
    surveysNotFound: 'Inventários não encontrados (papéis ignorados): {{names}}',
    userGroupsNotFound: 'Grupos de usuários não encontrados (associações ignoradas): {{names}}',
  },
  userSurveys: 'Inventários do usuário',
  userView: {
    scale: 'Escala',
    rotate: 'Rotacionar',
    dragAndDrop: 'Solte uma imagem acima ou',
    upload: 'Enviar',
    remove: 'Remover foto de perfil?',
    sendNewInvitation: 'Enviar novo convite',
    removeFromSurvey: 'Remover do inventário',
    confirmRemove: 'Tem certeza de que deseja revogar o acesso de {{user}} ao inventário {{survey}}?',
    removeUserConfirmation: 'Usuário {{user}} foi removido do inventário {{survey}}',
    maxSurveysUserCanCreate: 'Máximo de inventários que o usuário pode criar',
    preferredUILanguage: {
      label: 'Idioma preferido da interface',
      auto: 'Detectado automaticamente ({{detectedLanguage}})',
    },
    newPassword: 'Senha',
    confirmPassword: 'Confirmar senha',
    manageTwoFactorDevices: {
      label: 'Gerenciar 2FA',
      title: 'Gerenciar dispositivos de autenticação em dois fatores',
    },
  },
}
