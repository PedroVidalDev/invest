export const ptBR = {
  common: {
    brandTagline: 'Seu futuro financeiro começa agora.',
    showPassword: 'Mostrar senha',
    hidePassword: 'Ocultar senha',
    loadingSession: 'Carregando sessão',
    checkingAccess: 'Verificando acesso',
    networkError:
      'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.',
    unexpectedError: 'Erro inesperado na comunicação com o servidor.',
  },
  theme: {
    light: 'Claro',
    dark: 'Escuro',
    switchToLight: 'Alternar para tema claro',
    switchToDark: 'Alternar para tema escuro',
    appearanceLabel: 'Aparência',
  },
  language: {
    label: 'Idioma',
    switchAriaLabel: 'Selecionar idioma',
    ptShort: 'PT',
    enShort: 'EN',
    ptFull: 'Português (Brasil)',
    enFull: 'English (US)',
  },
  nav: {
    menuHeading: 'Menu',
    primaryAriaLabel: 'Navegação principal',
    mobileAriaLabel: 'Navegação mobile',
    comingSoon: 'Em breve',
    personalPortfolio: 'Carteira pessoal',
    goToLogin: 'Ir para tela de login',
    loginTitle: 'Tela de login',
    items: {
      dashboard: 'Início',
      investments: 'Investimentos',
      alerts: 'Alertas',
      operations: 'Operações',
      profile: 'Perfil',
    },
  },
  authShell: {
    badge: 'Gestão patrimonial inteligente',
    heroTitle: 'Seu futuro financeiro começa agora.',
    heroSubtitle:
      'Centralize seus investimentos, acompanhe a rentabilidade em tempo real e receba alertas de preço no momento certo.',
    copyright:
      '© {year} Invest. Plataforma segura para acompanhar sua evolução financeira.',
    tabSwitcherAriaLabel: 'Alternar entre entrar e criar conta',
    tabs: {
      login: 'Entrar',
      register: 'Criar conta',
    },
    footerSecurity: 'Conexão protegida · Autenticação JWT',
    preview: {
      totalBalance: 'Saldo total',
      monthlyGain: '+ R$ 8.532,17 (7,26%) no mês',
      trendingUp: 'Em alta',
      myEquity: 'Meu patrimônio',
      assetClassesCount: '4 classes de ativos',
      portfolioShare: '{share} da carteira',
      insightTitle: 'Sua carteira sempre equilibrada',
      insightSubtitle:
        'Monitore renda fixa, ações, FIIs e cripto com alertas inteligentes.',
      allTimeframe: 'TODOS',
      categories: {
        fixedIncome: 'Renda Fixa',
        stocks: 'Ações',
        fiis: 'Fundos Imobiliários',
        crypto: 'Criptomoedas',
      },
    },
  },
  verification: {
    descriptionPrefix: 'Enviamos um código de 6 dígitos para',
    descriptionSuffix: 'Digite o código abaixo para confirmar sua conta.',
    codeLabel: 'Código de verificação',
    digitAriaLabel: 'Dígito {index} de {total}',
    confirmButton: 'Confirmar e-mail',
    confirmingButton: 'Verificando código...',
    resending: 'Reenviando código...',
    resendCountdown: 'Reenviar código em {time}',
    resendAction: 'Não recebeu? Reenviar código',
    defaultSkipLabel: 'Verificar depois e ir para o painel',
  },
  login: {
    steps: {
      credentials: {
        title: 'Bem-vindo de volta',
        subtitle:
          'Acesse sua carteira e acompanhe seus rendimentos em tempo real.',
      },
      verify: {
        title: 'Confirme seu e-mail',
        subtitle:
          'Finalize a verificação de segurança para ativar todos os recursos.',
      },
      recovery: {
        title: 'Recuperar senha',
        subtitle:
          'Enviaremos um código temporário para redefinir o acesso à sua conta.',
      },
    },
    form: {
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@exemplo.com',
      passwordLabel: 'Senha',
      passwordPlaceholder: 'Digite sua senha',
      forgotPassword: 'Esqueci minha senha',
      submitButton: 'Entrar na minha conta',
      submittingButton: 'Entrando...',
      noAccountPrompt: 'Ainda não tem uma conta?',
      createAccountLink: 'Criar conta gratuitamente',
    },
    recovery: {
      emailLabel: 'E-mail cadastrado',
      emailPlaceholder: 'voce@exemplo.com',
      codeLabel: 'Código de recuperação (6 dígitos)',
      codePlaceholder: '000000',
      newPasswordLabel: 'Nova senha',
      newPasswordPlaceholder: 'Mínimo de {min} caracteres',
      confirmPasswordLabel: 'Confirmar nova senha',
      confirmPasswordPlaceholder: 'Repita a nova senha',
      sendCodeButton: 'Enviar código de recuperação',
      sendingCodeButton: 'Enviando código...',
      resetButton: 'Redefinir senha',
      resettingButton: 'Redefinindo senha...',
      backToLogin: 'Voltar para o login',
    },
    messages: {
      verificationSent: 'Enviamos um código de verificação para o seu e-mail.',
      verificationExisting:
        'Já existe um código recente enviado para o seu e-mail. Verifique sua caixa de entrada.',
      verificationResent:
        'Novo código enviado com sucesso. Confira seu e-mail.',
      recoverySent:
        'Se o e-mail estiver cadastrado, enviamos um código de 6 dígitos para redefinir sua senha.',
      recoverySuccess:
        'Senha redefinida com sucesso! Entre agora com sua nova senha.',
    },
    validation: {
      emailRequired: 'Informe seu e-mail.',
      emailInvalid: 'Informe um e-mail válido.',
      passwordRequired: 'Informe sua senha.',
      codeInvalid: 'Informe o código de 6 dígitos enviado por e-mail.',
      newPasswordMin: 'A nova senha deve ter pelo menos {min} caracteres.',
      passwordsMismatch: 'As senhas não coincidem.',
    },
    errors: {
      invalidCredentials:
        'E-mail ou senha inválidos. Verifique seus dados e tente novamente.',
      accountInactive:
        'Sua conta está inativa. Entre em contato com o suporte para reativá-la.',
      genericLogin: 'Não foi possível realizar o login. Tente novamente.',
      tokenInvalid: 'Código inválido. Verifique os dígitos e tente novamente.',
      tokenNotFound: 'Nenhum código ativo encontrado. Solicite um novo código.',
      tokenExpired:
        'Este código expirou. Solicite um novo código para continuar.',
      tokenRateLimit:
        'Limite de tentativas ou intervalo de reenvio atingido. Aguarde antes de tentar novamente.',
      tokenDelivery:
        'Não foi possível enviar o e-mail de verificação agora. Tente novamente em instantes.',
      genericVerification: 'Erro ao validar o código de verificação.',
      recoveryInvalid:
        'Código inválido ou expirado. Solicite um novo código e tente novamente.',
      genericRecovery: 'Não foi possível concluir a recuperação de senha.',
    },
  },
  register: {
    steps: {
      form: {
        title: 'Crie sua conta',
        subtitle:
          'Comece a organizar sua carteira e acompanhar seu patrimônio agora.',
      },
      verify: {
        title: 'Confirme seu e-mail',
        subtitle:
          'Digite o código enviado para ativar sua conta com segurança.',
      },
    },
    form: {
      nameLabel: 'Nome completo',
      namePlaceholder: 'Ex.: Natan Silva',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@exemplo.com',
      passwordLabel: 'Senha',
      passwordPlaceholder: 'Mínimo de {min} caracteres',
      confirmPasswordLabel: 'Confirmar senha',
      confirmPasswordPlaceholder: 'Repita sua senha',
      submitButton: 'Criar minha conta',
      submittingButton: 'Criando sua conta...',
      hasAccountPrompt: 'Já possui uma conta?',
      loginLink: 'Fazer login',
    },
    strength: {
      label: 'Força da senha',
      weak: 'Fraca',
      fair: 'Razoável',
      good: 'Boa',
      strong: 'Forte',
    },
    messages: {
      createdAndSent:
        'Conta criada! Enviamos um código de 6 dígitos para confirmar seu e-mail.',
      verificationResent:
        'Novo código enviado com sucesso. Confira seu e-mail.',
    },
    validation: {
      nameRequired: 'Informe seu nome completo.',
      nameMin: 'O nome deve ter pelo menos 2 caracteres.',
      emailRequired: 'Informe seu e-mail.',
      emailInvalid: 'Informe um e-mail válido.',
      passwordRequired: 'Crie uma senha de acesso.',
      passwordMin: 'A senha deve ter pelo menos {min} caracteres.',
      confirmRequired: 'Confirme sua senha.',
      passwordsMismatch: 'As senhas não coincidem.',
    },
    errors: {
      emailExists:
        'Já existe uma conta cadastrada com este e-mail. Tente entrar ou recuperar sua senha.',
      genericRegister: 'Não foi possível criar sua conta. Tente novamente.',
      tokenInvalid: 'Código inválido. Verifique os dígitos e tente novamente.',
      tokenExpired: 'Este código expirou. Solicite um novo código.',
      tokenRateLimit: 'Aguarde o intervalo antes de solicitar um novo código.',
      tokenDelivery:
        'Sua conta foi criada, mas não conseguimos enviar o e-mail agora. Você pode reenviar ou continuar para o painel.',
      genericVerification: 'Erro ao validar o código de verificação.',
    },
  },
  dashboard: {
    greeting: 'Olá, {name}',
    realtimeBadge: 'Mercado em tempo real',
    totalEquity: {
      label: 'Patrimônio total',
      showValuesAria: 'Mostrar valores',
      hideValuesAria: 'Ocultar valores',
      periodAriaLabel: 'Período de rentabilidade',
      totalInvested: 'Total investido',
      accumulatedProfit: 'Lucro acumulado',
      showBreakdown: 'Ver patrimônio por tipo',
      hideBreakdown: 'Ocultar patrimônio por tipo',
      timeframes: {
        '1D': { label: '1D', period: 'hoje' },
        '1S': { label: '1S', period: 'na semana' },
        '1M': { label: '1M', period: 'no mês' },
        '3M': { label: '3M', period: 'em 3 meses' },
        '1A': { label: '1A', period: 'em 12 meses' },
        TODOS: { label: 'TODOS', period: 'desde o início' },
      },
    },
    assetTypes: {
      sectionAriaLabel: 'Patrimônio separado por tipo de ativo',
      assetsCount: '{count} ativos',
      activeFilter: 'Filtro ativo',
      filterTable: 'Filtrar tabela →',
      items: {
        fixed_income: {
          shortLabel: 'Renda Fixa',
          label: 'Renda Fixa',
          subtitle: 'Tesouro Direto · CDBs',
        },
        stocks: {
          shortLabel: 'Ações',
          label: 'Ações (B3)',
          subtitle: 'Renda Variável · Crescimento',
        },
        fiis: {
          shortLabel: 'FIIs',
          label: 'Fundos Imobiliários',
          subtitle: 'Dividendos · Renda passiva',
        },
        crypto: {
          shortLabel: 'Criptomoedas',
          label: 'Criptomoedas',
          subtitle: 'Ativos digitais · Inovação',
        },
        unapplied: {
          shortLabel: 'Não aplicado',
          label: 'Não aplicado',
          subtitle: 'Dinheiro parado · Saldo disponível para compras',
        },
      },
      availableForPurchase: 'Pronto para investir',
    },
    marketTable: {
      sectionAriaLabel: 'Valores atuais dos ativos',
      title: 'Cotação dos ativos',
      subtitle:
        'Acompanhe os valores atuais das principais criptomoedas, ações, FIIs e títulos de renda fixa.',
      assetSingular: 'ativo',
      assetPlural: 'ativos',
      filterByCategoryAria: 'Filtrar ativos por tipo',
      allFilter: 'Todos',
      favoritesButton: 'Favoritos',
      emptyTitle: 'Nenhum ativo encontrado com esse filtro',
      emptyFavoritesDescription:
        'Marque a estrela ao lado de qualquer ativo para adicioná-lo aos seus favoritos ou desative o filtro.',
      emptyCategoryDescription:
        'Tente selecionar outra categoria para visualizar os ativos disponíveis.',
      clearFilters: 'Limpar filtros',
      columns: {
        favorite: 'Favorito',
        asset: 'Ativo',
        type: 'Tipo',
        currentPrice: 'Valor atual',
        change24h: 'Variação 24h',
        volume: 'Volume / Liquidez',
        trend7d: 'Tendência (7d)',
      },
      addFavoriteAria: 'Adicionar {ticker} aos favoritos',
      removeFavoriteAria: 'Remover {ticker} dos favoritos',
      liquidityD0: 'Liquidez D+0',
      liquidityD1: 'Liquidez D+1',
      treasurySelicName: 'Tesouro Selic 2029',
      treasuryIpcaName: 'Tesouro IPCA+ 2035',
    },
  },
  investmentsModal: {
    title: 'Investimentos',
    subtitle: 'Escolha a classe de ativos que deseja acompanhar ou gerenciar.',
    closeAria: 'Fechar modal de investimentos',
    options: {
      fixedIncome: {
        title: 'Renda Fixa',
        description:
          'Acompanhe seus títulos IPCA, SELIC, CDI e prefixados com lucro acumulado.',
        tag: 'Segurança e previsibilidade',
      },
      stocks: {
        title: 'Ações',
        description:
          'Veja preço médio, cotação atual e lotes de compra segmentados da B3.',
        tag: 'Renda variável',
      },
      crypto: {
        title: 'Criptomoedas',
        description:
          'Controle preço médio, cotação atual e cada compra segmentada em cripto.',
        tag: 'Ativos digitais',
      },
      unapplied: {
        title: 'Não aplicado',
        description:
          'Gerencie seu dinheiro parado, adicione ou remova saldo e veja o histórico.',
        tag: 'Saldo disponível',
      },
    },
  },
  fixedIncome: {
    title: 'Renda Fixa',
    subtitle:
      'Visualize seus títulos e fundos separados por indexador e acompanhe quanto já lucrou.',
    addButton: 'Adicionar fundo',
    editButton: 'Editar',
    totalApplied: 'Total aplicado',
    currentTotal: 'Saldo atual',
    totalProfit: 'Lucro acumulado',
    appliedLabel: 'Aplicado',
    currentLabel: 'Atual',
    profitLabel: 'Já lucrou',
    rateLabel: 'Taxa / Indexador',
    liquidityLabel: 'Liquidez',
    maturityLabel: 'Vencimento',
    indexers: {
      IPCA: 'IPCA+',
      SELIC: 'SELIC',
      CDI: 'CDI',
      PREFIXED: 'Prefixado',
    },
    modal: {
      addTitle: 'Novo fundo ou título',
      addSubtitle:
        'Cadastre um novo tipo de renda fixa para acompanhar sua rentabilidade.',
      editTitle: 'Editar título / fundo',
      editSubtitle:
        'Atualize os valores e a rentabilidade deste ativo de renda fixa.',
      closeAria: 'Fechar formulário de renda fixa',
      nameLabel: 'Nome do título ou fundo',
      namePlaceholder: 'Ex.: Tesouro IPCA+ 2040',
      indexerLabel: 'Indexador',
      rateLabel: 'Taxa contratada',
      ratePlaceholder: 'Ex.: IPCA + 6,50% a.a.',
      appliedLabel: 'Valor aplicado (R$)',
      currentLabel: 'Valor atual (R$)',
      liquidityLabel: 'Liquidez',
      liquidityPlaceholder: 'Ex.: D+0 ou no vencimento',
      maturityLabel: 'Vencimento',
      maturityPlaceholder: 'Ex.: Ago/2035',
      cancelButton: 'Cancelar',
      saveNewButton: 'Adicionar fundo',
      saveEditButton: 'Salvar alterações',
      validationRequired: 'Preencha o nome e valores numéricos válidos.',
    },
  },
  positions: {
    totalPosition: 'Posição atual',
    totalInvested: 'Total investido',
    totalResult: 'Resultado total',
    averagePrice: 'Preço médio',
    currentPrice: 'Cotação atual',
    quantity: 'Quantidade',
    result: 'Resultado',
    actionsColumn: 'Ações',
    openActionsAria: 'Abrir ações para {item}',
    viewDetailsHint: 'Ver compras',
    registerAlertButton: 'Cadastrar alerta',
    addAssetButton: 'Adicionar ativo',
    addPurchaseButton: 'Adicionar compra',
    lotsSectionTitle: 'Compras segmentadas',
    lotsSectionSubtitle:
      'Compare o preço de cada compra com a cotação atual para saber exatamente quais lotes vender.',
    lotsCount: '{count} compras',
    buyPrice: 'Preço de compra',
    currentLotValue: 'Valor atual',
    lotResult: 'Resultado do lote',
    emptyLotsTitle: 'Nenhuma compra registrada',
    emptyLotsDescription:
      'Adicione uma nova compra para acompanhar seus lotes segmentados.',
    emptyListTitle: 'Nenhum ativo cadastrado',
    emptyListDescription:
      'Clique no botão acima para adicionar seu primeiro ativo.',
    notFoundTitle: 'Ativo não encontrado',
    notFoundDescription:
      'Não encontramos posições cadastradas para este ativo.',
    menu: {
      title: 'Ações de {item}',
      subtitle: 'Escolha o que deseja fazer com este registro.',
      closeAria: 'Fechar menu de ações',
      edit: 'Editar',
      editDescription: 'Atualize quantidade ou preço de compra deste lote.',
      sell: 'Vender',
      sellDescription: 'Registrar a venda e encerrar esta posição.',
      delete: 'Excluir',
      deleteDescription: 'Remover definitivamente este registro da carteira.',
    },
    confirm: {
      closeAria: 'Fechar confirmação',
      cancelButton: 'Cancelar',
      deleteTitle: 'Confirmar exclusão',
      deletePositionDescription:
        'Tem certeza que deseja excluir {item} da sua carteira? Esta ação não pode ser desfeita.',
      deleteLotDescription:
        'Tem certeza que deseja excluir este lote de {item}? Esta ação não pode ser desfeita.',
      deleteConfirmButton: 'Confirmar exclusão',
    },
    sellModal: {
      title: 'Vender {ticker}',
      subtitleCrypto:
        'Informe a quantidade e a moeda para conversão do valor vendido.',
      subtitleStock:
        'Informe a quantidade a vender. O valor será creditado em Não aplicado.',
      closeAria: 'Fechar modal de venda',
      quantityLabel: 'Quantidade para vender',
      quantityPlaceholder: 'Informe a quantidade',
      availableHint: 'Disponível: {max} {ticker}',
      maxButton: 'Máx',
      conversionCurrencyLabel: 'Converter para a moeda',
      defaultPreferenceTag: 'Padrão das preferências',
      stockDestinationTitle: 'Destino do valor: Não aplicado',
      stockDestinationSubtitle:
        'Vendas de ações são creditadas automaticamente no seu saldo de dinheiro parado (BRL).',
      previewLabel: 'Prévia estimada da venda',
      previewEmpty: 'Digite uma quantidade válida para ver o valor estimado.',
      previewCreditNote: 'Será adicionado ao saldo de Não aplicado.',
      previewConversionNote: 'Equivalente a {brl} na cotação atual.',
      cancelButton: 'Cancelar',
      confirmButton: 'Confirmar venda',
      validationRequired: 'Informe uma quantidade maior que zero.',
      validationExceedsMax:
        'A quantidade não pode ultrapassar o disponível ({max} {ticker}).',
    },
    idleCashFunding: {
      toggleTitle: 'Usar dinheiro parado (Não aplicado)',
      availableBadge: 'Disponível: {amount}',
      amountLabel: 'Valor a usar do saldo Não aplicado (R$)',
      useMaxButton: 'Usar máximo',
      fromIdleLabel: 'De Não aplicado',
      externalContributionLabel: 'Aporte externo',
      remainingIdleLabel: 'Restante em Não aplicado',
      noBalanceHint:
        'Você não possui saldo disponível em Não aplicado no momento.',
      validationExceedsAvailable:
        'O valor não pode ultrapassar o saldo disponível em Não aplicado.',
      validationExceedsTotal:
        'O valor não pode ultrapassar o total desta compra.',
    },
    formModal: {
      closeAria: 'Fechar formulário',
      addAssetTitle: 'Adicionar novo ativo',
      addAssetSubtitle:
        'Informe os dados iniciais da compra para acompanhar sua posição.',
      addLotTitle: 'Nova compra em {ticker}',
      addLotSubtitle:
        'Registre mais um lote de compra para acompanhar o preço segmentado.',
      editLotTitle: 'Editar compra em {ticker}',
      editLotSubtitle: 'Atualize a quantidade ou o preço pago por este lote.',
      tickerLabel: 'Ticker / Código',
      tickerPlaceholder: 'Digite para buscar (ex.: PETR4, BBAS3, BTC)',
      tickerNoResults: 'Nenhum ativo encontrado para este código.',
      nameLabel: 'Nome do ativo',
      nameAutoPlaceholder:
        'Preenchido automaticamente ao informar um ticker válido',
      externalQuoteBadge: 'Cotação atual (API): {price}',
      quantityLabel: 'Quantidade',
      quantityPlaceholder: 'Ex.: 100 ou 0.015',
      buyPriceLabel: 'Preço de compra (R$)',
      buyPricePlaceholder: 'Ex.: 36.50',
      cancelButton: 'Cancelar',
      saveAddButton: 'Adicionar',
      saveEditButton: 'Salvar alterações',
      validationRequired: 'Preencha todos os campos com valores válidos.',
      validationInvalidTicker:
        'Selecione ou digite um ticker válido da lista de ativos.',
    },
  },
  stocks: {
    title: 'Ações',
    subtitle:
      'Acompanhe seu preço médio feito e a cotação atual. Clique em uma ação para ver suas compras segmentadas.',
    backToList: 'Voltar para Ações',
    assetColumn: 'Ação',
    tableTitle: 'Minhas ações',
    addButton: 'Adicionar ação',
  },
  crypto: {
    title: 'Criptomoedas',
    subtitle:
      'Acompanhe seu preço médio feito e a cotação atual. Clique em uma cripto para ver suas compras segmentadas.',
    backToList: 'Voltar para Criptomoedas',
    assetColumn: 'Criptomoeda',
    tableTitle: 'Minhas criptomoedas',
    addButton: 'Adicionar cripto',
  },
  unappliedCash: {
    title: 'Não aplicado',
    subtitle:
      'Controle o dinheiro parado disponível para aportes em renda fixa, ações ou criptomoedas.',
    balanceLabel: 'Saldo disponível',
    readyBadge: 'Pronto para investir',
    addBalanceButton: 'Adicionar saldo',
    removeBalanceButton: 'Remover saldo',
    totalInflows: 'Total de entradas',
    totalOutflows: 'Total de saídas',
    historyTitle: 'Histórico de ações',
    historySubtitle:
      'Acompanhe aportes, retiradas, créditos de vendas de ações e usos em compras.',
    entriesCount: '{count} movimentações',
    filters: {
      all: 'Todos',
      in: 'Entradas',
      out: 'Saídas',
    },
    kinds: {
      deposit: 'Entrada',
      withdraw: 'Retirada',
      stock_sale: 'Venda de ação',
      asset_purchase: 'Compra de ativo',
    },
    defaultNotes: {
      monthlyContribution: 'Aporte mensal na conta',
      stockSaleSample: 'Crédito de venda de {ticker}',
      assetPurchaseSample: 'Uso de saldo na compra de {ticker}',
      manualDeposit: 'Adição manual de saldo',
      manualWithdraw: 'Remoção manual de saldo',
    },
    balanceAfterLabel: 'Saldo: {balance}',
    emptyHistoryTitle: 'Nenhuma movimentação encontrada',
    emptyHistoryDescription:
      'Adicione ou remova saldo acima, ou limpe o filtro selecionado.',
    modal: {
      addTitle: 'Adicionar saldo',
      addSubtitle:
        'Informe o valor que deseja adicionar ao saldo de Não aplicado.',
      removeTitle: 'Remover saldo',
      removeSubtitle:
        'Informe o valor que deseja retirar do saldo de Não aplicado.',
      closeAria: 'Fechar modal de movimentação',
      amountLabel: 'Valor (R$)',
      amountPlaceholder: 'Ex.: 1500.00',
      availableHint: 'Disponível para retirada: {amount}',
      maxButton: 'Máx',
      noteLabel: 'Descrição (opcional)',
      noteAddPlaceholder: 'Ex.: Aporte mensal, reserva...',
      noteRemovePlaceholder: 'Ex.: Transferência para conta corrente...',
      cancelButton: 'Cancelar',
      confirmAddButton: 'Adicionar saldo',
      confirmRemoveButton: 'Remover saldo',
      validationRequired: 'Informe um valor maior que zero.',
      validationExceedsBalance:
        'O valor não pode ultrapassar o saldo disponível ({amount}).',
    },
  },
  profile: {
    title: 'Perfil',
    subtitle: 'Gerencie sua conta, preferências de exibição e segurança.',
    memberRole: 'Investidor pessoal',
    openAction: 'Abrir',
    options: {
      preferences: {
        title: 'Preferências',
        description:
          'Configure o tema do aplicativo (escuro, claro ou dispositivo) e o idioma.',
      },
      personalData: {
        title: 'Dados pessoais',
        description: 'Atualize seu nome, e-mail de acesso e foto de perfil.',
      },
      security: {
        title: 'Segurança e senha',
        description:
          'Altere sua senha e acompanhe o status de verificação da conta.',
      },
      integrations: {
        title: 'Integrações',
        description:
          'Gerencie chaves de API da Binance e conexões com corretoras.',
      },
      notifications: {
        title: 'Notificações e alertas',
        description:
          'Defina como deseja receber avisos de preço e movimentações.',
      },
      privacy: {
        title: 'Privacidade',
        description:
          'Controle a exibição de valores sensíveis e preferências locais.',
      },
    },
  },
  preferences: {
    title: 'Preferências',
    subtitle: 'Personalize o tema visual e o idioma do Invest.',
    backToProfile: 'Voltar para Perfil',
    themeSectionTitle: 'Tema do aplicativo',
    themeSectionSubtitle:
      'Escolha entre escuro, claro ou acompanhe automaticamente o tema do seu dispositivo.',
    themeOptions: {
      dark: {
        title: 'Escuro',
        description: 'Visual noturno profundo com alto contraste financeiro.',
      },
      light: {
        title: 'Claro',
        description: 'Superfícies claras e nítidas para ambientes iluminados.',
      },
      system: {
        title: 'Dispositivo',
        description: 'Sincroniza automaticamente com o tema do sistema.',
      },
    },
    languageSectionTitle: 'Idioma',
    languageSectionSubtitle:
      'Selecione o idioma de exibição de menus, rótulos e formatação numérica.',
    cryptoCurrencySectionTitle: 'Moeda padrão de conversão (Cripto)',
    cryptoCurrencySectionSubtitle:
      'Escolha a moeda padrão para a qual o valor será convertido ao vender criptomoedas. Vendas de ações vão sempre para Não aplicado (BRL).',
    cryptoCurrencies: {
      USDT: {
        name: 'Tether USD',
        description: 'Stablecoin padrão para liquidez em corretoras cripto.',
      },
      BRL: {
        name: 'Real Brasileiro',
        description: 'Conversão direta para moeda local (R$).',
      },
      USDC: {
        name: 'USD Coin',
        description: 'Stablecoin lastreada em dólar com alta liquidez.',
      },
      USD: {
        name: 'Dólar Americano',
        description: 'Conversão em dólar fiduciário (US$).',
      },
    },
    savedLocallyHint:
      'Suas preferências são aplicadas imediatamente e salvas no navegador.',
  },
  alerts: {
    title: 'Alertas',
    subtitle:
      'Acompanhe seus alertas ativos e rodados para venda automática quando o ativo atingir o alvo.',
    addButton: 'Adicionar alerta',
    tableTitle: 'Lista de alertas',
    countLabel: '{count} alertas',
    createdBanner: 'Alerta cadastrado para {ticker} com sucesso!',
    columns: {
      asset: 'Ativo',
      rule: 'Regra e valor alvo',
      sellAction: 'Venda configurada',
      status: 'Status',
      actions: 'Ações',
    },
    kinds: {
      stock: 'Ação',
      crypto: 'Cripto',
    },
    conditions: {
      ABOVE: 'Acima de',
      BELOW: 'Abaixo de',
    },
    statuses: {
      active: 'Ativo',
      triggered: 'Rodado',
    },
    destinationUnapplied: 'Não aplicado',
    emptyTitle: 'Nenhum alerta cadastrado',
    emptyDescription:
      'Clique em "Adicionar alerta" para configurar seu primeiro gatilho de preço.',
    menu: {
      title: 'Ações do alerta ({ticker})',
      subtitle: 'Escolha o que deseja fazer com este alerta.',
      closeAria: 'Fechar menu do alerta',
      edit: 'Editar',
      editDescription: 'Altere valor alvo, regra ou quantidade de venda.',
      delete: 'Excluir',
      deleteDescription: 'Remover este alerta permanentemente.',
    },
    confirmDelete: {
      title: 'Excluir alerta',
      description:
        'Tem certeza que deseja excluir o alerta configurado para {ticker}?',
      confirmButton: 'Confirmar exclusão',
      cancelButton: 'Cancelar',
      closeAria: 'Fechar confirmação de exclusão',
    },
    form: {
      addTitle: 'Novo alerta',
      addSubtitle:
        'Selecione o tipo de investimento para configurar o gatilho de preço e venda.',
      editTitle: 'Editar alerta',
      editSubtitle:
        'Atualize a regra, o valor alvo ou a quantidade configurada para venda.',
      closeAria: 'Fechar formulário de alerta',
      investmentTypeLabel: 'Tipo de investimento',
      investmentTypes: {
        stock: 'Ações',
        crypto: 'Criptomoedas',
      },
      selectTypePrompt:
        'Escolha Ações ou Criptomoedas acima para exibir os campos do alerta.',
      ruleLabel: 'Regra do alerta',
      targetPriceLabel: 'Valor alvo (R$)',
      targetPricePlaceholder: 'Ex.: 42.00 ou 550000.00',
      sellQuantityLabel: 'Quanto deve vender',
      sellQuantityPlaceholder: 'Ex.: 100 ou 0.006',
      conversionCurrencyLabel: 'Converter para a moeda',
      stockDestinationNote:
        'Ao disparar, o valor vendido em ações será creditado em Não aplicado (BRL).',
      cancelButton: 'Cancelar',
      saveNewButton: 'Salvar alerta',
      saveEditButton: 'Salvar alterações',
      validationSelectType: 'Selecione o tipo de investimento.',
      validationInvalidTicker: 'Selecione um ativo válido da lista.',
      validationInvalidValues:
        'Informe um valor alvo e uma quantidade de venda maiores que zero.',
    },
  },
} as const
