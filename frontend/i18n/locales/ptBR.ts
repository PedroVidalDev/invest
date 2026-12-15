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
      portfolio: 'Carteira',
      operations: 'Operações',
      alerts: 'Alertas',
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
      },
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
} as const
