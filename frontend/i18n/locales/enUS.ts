import type { TranslationDictionary } from '../types'

export const enUS: TranslationDictionary = {
  common: {
    brandTagline: 'Your financial future starts now.',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    loadingSession: 'Loading session',
    checkingAccess: 'Checking access',
    networkError:
      'Unable to connect to the server. Check your connection and try again.',
    unexpectedError: 'Unexpected error communicating with the server.',
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    appearanceLabel: 'Appearance',
  },
  language: {
    label: 'Language',
    switchAriaLabel: 'Select language',
    ptShort: 'PT',
    enShort: 'EN',
    ptFull: 'Português (Brasil)',
    enFull: 'English (US)',
  },
  nav: {
    menuHeading: 'Menu',
    primaryAriaLabel: 'Primary navigation',
    mobileAriaLabel: 'Mobile navigation',
    comingSoon: 'Soon',
    personalPortfolio: 'Personal portfolio',
    goToLogin: 'Go to login screen',
    loginTitle: 'Login screen',
    items: {
      dashboard: 'Home',
      investments: 'Investments',
      alerts: 'Alerts',
      operations: 'Operations',
      profile: 'Profile',
    },
  },
  authShell: {
    badge: 'Smart wealth management',
    heroTitle: 'Your financial future starts now.',
    heroSubtitle:
      'Centralize your investments, track real-time performance, and get price alerts at the right moment.',
    copyright:
      '© {year} Invest. Secure platform to track your financial growth.',
    tabSwitcherAriaLabel: 'Switch between sign in and create account',
    tabs: {
      login: 'Sign in',
      register: 'Create account',
    },
    footerSecurity: 'Protected connection · JWT authentication',
    preview: {
      totalBalance: 'Total balance',
      monthlyGain: '+ R$ 8,532.17 (7.26%) this month',
      trendingUp: 'Trending up',
      myEquity: 'My portfolio',
      assetClassesCount: '4 asset classes',
      portfolioShare: '{share} of portfolio',
      insightTitle: 'Your portfolio always balanced',
      insightSubtitle:
        'Monitor fixed income, stocks, REITs, and crypto with smart alerts.',
      allTimeframe: 'ALL',
      categories: {
        fixedIncome: 'Fixed Income',
        stocks: 'Stocks',
        fiis: 'REITs (FIIs)',
        crypto: 'Crypto',
      },
    },
  },
  verification: {
    descriptionPrefix: 'We sent a 6-digit code to',
    descriptionSuffix: 'Enter the code below to confirm your account.',
    codeLabel: 'Verification code',
    digitAriaLabel: 'Digit {index} of {total}',
    confirmButton: 'Confirm email',
    confirmingButton: 'Verifying code...',
    resending: 'Resending code...',
    resendCountdown: 'Resend code in {time}',
    resendAction: "Didn't receive it? Resend code",
    defaultSkipLabel: 'Verify later and go to dashboard',
  },
  login: {
    steps: {
      credentials: {
        title: 'Welcome back',
        subtitle: 'Access your portfolio and track your returns in real time.',
      },
      verify: {
        title: 'Confirm your email',
        subtitle: 'Complete the security check to unlock all account features.',
      },
      recovery: {
        title: 'Reset password',
        subtitle:
          'We will send a temporary code to reset access to your account.',
      },
    },
    form: {
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter your password',
      forgotPassword: 'Forgot password?',
      submitButton: 'Sign in to my account',
      submittingButton: 'Signing in...',
      noAccountPrompt: "Don't have an account yet?",
      createAccountLink: 'Create a free account',
    },
    recovery: {
      emailLabel: 'Registered email',
      emailPlaceholder: 'you@example.com',
      codeLabel: 'Recovery code (6 digits)',
      codePlaceholder: '000000',
      newPasswordLabel: 'New password',
      newPasswordPlaceholder: 'At least {min} characters',
      confirmPasswordLabel: 'Confirm new password',
      confirmPasswordPlaceholder: 'Repeat the new password',
      sendCodeButton: 'Send recovery code',
      sendingCodeButton: 'Sending code...',
      resetButton: 'Reset password',
      resettingButton: 'Resetting password...',
      backToLogin: 'Back to sign in',
    },
    messages: {
      verificationSent: 'We sent a verification code to your email.',
      verificationExisting:
        'A recent code has already been sent to your email. Please check your inbox.',
      verificationResent:
        'New code sent successfully. Please check your email.',
      recoverySent:
        'If the email is registered, we sent a 6-digit code to reset your password.',
      recoverySuccess:
        'Password reset successfully! Sign in now with your new password.',
    },
    validation: {
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email address.',
      passwordRequired: 'Enter your password.',
      codeInvalid: 'Enter the 6-digit code sent by email.',
      newPasswordMin:
        'The new password must be at least {min} characters long.',
      passwordsMismatch: 'Passwords do not match.',
    },
    errors: {
      invalidCredentials:
        'Invalid email or password. Check your details and try again.',
      accountInactive:
        'Your account is inactive. Contact support to reactivate it.',
      genericLogin: 'Unable to sign in. Please try again.',
      tokenInvalid: 'Invalid code. Check the digits and try again.',
      tokenNotFound: 'No active code found. Please request a new code.',
      tokenExpired: 'This code has expired. Request a new code to continue.',
      tokenRateLimit:
        'Attempt limit or resend cooldown reached. Please wait before trying again.',
      tokenDelivery:
        'Unable to send the verification email right now. Please try again shortly.',
      genericVerification: 'Error validating the verification code.',
      recoveryInvalid:
        'Invalid or expired code. Request a new code and try again.',
      genericRecovery: 'Unable to complete password recovery.',
    },
  },
  register: {
    steps: {
      form: {
        title: 'Create your account',
        subtitle:
          'Start organizing your portfolio and tracking your wealth today.',
      },
      verify: {
        title: 'Confirm your email',
        subtitle: 'Enter the code sent to securely activate your account.',
      },
    },
    form: {
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Natan Silva',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: 'At least {min} characters',
      confirmPasswordLabel: 'Confirm password',
      confirmPasswordPlaceholder: 'Repeat your password',
      submitButton: 'Create my account',
      submittingButton: 'Creating your account...',
      hasAccountPrompt: 'Already have an account?',
      loginLink: 'Sign in',
    },
    strength: {
      label: 'Password strength',
      weak: 'Weak',
      fair: 'Fair',
      good: 'Good',
      strong: 'Strong',
    },
    messages: {
      createdAndSent:
        'Account created! We sent a 6-digit code to confirm your email.',
      verificationResent:
        'New code sent successfully. Please check your email.',
    },
    validation: {
      nameRequired: 'Enter your full name.',
      nameMin: 'Name must be at least 2 characters long.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email address.',
      passwordRequired: 'Create an access password.',
      passwordMin: 'Password must be at least {min} characters long.',
      confirmRequired: 'Confirm your password.',
      passwordsMismatch: 'Passwords do not match.',
    },
    errors: {
      emailExists:
        'An account with this email already exists. Try signing in or resetting your password.',
      genericRegister: 'Unable to create your account. Please try again.',
      tokenInvalid: 'Invalid code. Check the digits and try again.',
      tokenExpired: 'This code has expired. Please request a new code.',
      tokenRateLimit:
        'Please wait for the cooldown before requesting a new code.',
      tokenDelivery:
        'Your account was created, but we could not send the email right now. You can resend or continue to the dashboard.',
      genericVerification: 'Error validating the verification code.',
    },
  },
  dashboard: {
    greeting: 'Hello, {name}',
    realtimeBadge: 'Live market',
    totalEquity: {
      label: 'Total equity',
      showValuesAria: 'Show values',
      hideValuesAria: 'Hide values',
      periodAriaLabel: 'Performance timeframe',
      totalInvested: 'Total invested',
      accumulatedProfit: 'Total profit',
      showBreakdown: 'View equity by type',
      hideBreakdown: 'Hide equity by type',
      timeframes: {
        '1D': { label: '1D', period: 'today' },
        '1S': { label: '1W', period: 'this week' },
        '1M': { label: '1M', period: 'this month' },
        '3M': { label: '3M', period: 'in 3 months' },
        '1A': { label: '1Y', period: 'in 12 months' },
        TODOS: { label: 'ALL', period: 'all time' },
      },
    },
    assetTypes: {
      sectionAriaLabel: 'Equity split by asset class',
      assetsCount: '{count} assets',
      activeFilter: 'Filter active',
      filterTable: 'Filter table →',
      items: {
        fixed_income: {
          shortLabel: 'Fixed Income',
          label: 'Fixed Income',
          subtitle: 'Treasury Bonds · CDs',
        },
        stocks: {
          shortLabel: 'Stocks',
          label: 'Stocks (B3)',
          subtitle: 'Equities · Growth',
        },
        fiis: {
          shortLabel: 'REITs',
          label: 'Real Estate Funds',
          subtitle: 'Dividends · Passive income',
        },
        crypto: {
          shortLabel: 'Crypto',
          label: 'Cryptocurrencies',
          subtitle: 'Digital assets · Innovation',
        },
        unapplied: {
          shortLabel: 'Unapplied',
          label: 'Unapplied Cash',
          subtitle: 'Idle cash · Available balance for purchases',
        },
      },
      availableForPurchase: 'Ready to invest',
    },
    marketTable: {
      sectionAriaLabel: 'Current asset prices',
      title: 'Asset prices',
      subtitle:
        'Track current prices for top cryptocurrencies, stocks, REITs, and fixed income securities.',
      assetSingular: 'asset',
      assetPlural: 'assets',
      filterByCategoryAria: 'Filter assets by type',
      allFilter: 'All',
      favoritesButton: 'Favorites',
      emptyTitle: 'No assets match this filter',
      emptyFavoritesDescription:
        'Click the star next to any asset to add it to your favorites or clear the filter.',
      emptyCategoryDescription:
        'Try selecting another category to view available assets.',
      clearFilters: 'Clear filters',
      columns: {
        favorite: 'Favorite',
        asset: 'Asset',
        type: 'Type',
        currentPrice: 'Current price',
        change24h: '24h change',
        volume: 'Volume / Liquidity',
        trend7d: 'Trend (7d)',
      },
      addFavoriteAria: 'Add {ticker} to favorites',
      removeFavoriteAria: 'Remove {ticker} from favorites',
      liquidityD0: 'T+0 Liquidity',
      liquidityD1: 'T+1 Liquidity',
      treasurySelicName: 'Treasury Selic 2029',
      treasuryIpcaName: 'Treasury IPCA+ 2035',
    },
  },
  investmentsModal: {
    title: 'Investments',
    subtitle: 'Choose the asset class you want to explore or manage.',
    closeAria: 'Close investments modal',
    options: {
      fixedIncome: {
        title: 'Fixed Income',
        description:
          'Track IPCA, SELIC, CDI, and fixed-rate securities with accumulated profit.',
        tag: 'Safety & predictability',
      },
      stocks: {
        title: 'Stocks',
        description:
          'View average buy price, current quote, and segmented B3 purchase lots.',
        tag: 'Equities',
      },
      crypto: {
        title: 'Cryptocurrencies',
        description:
          'Track average buy price, live quote, and each segmented crypto purchase.',
        tag: 'Digital assets',
      },
      unapplied: {
        title: 'Unapplied Cash',
        description:
          'Manage idle cash, deposit or withdraw funds, and review your activity history.',
        tag: 'Available balance',
      },
    },
  },
  fixedIncome: {
    title: 'Fixed Income',
    subtitle:
      'View your bonds and funds separated by indexer and track how much you have earned.',
    addButton: 'Add fund',
    editButton: 'Edit',
    totalApplied: 'Total invested',
    currentTotal: 'Current balance',
    totalProfit: 'Accumulated profit',
    appliedLabel: 'Invested',
    currentLabel: 'Current',
    profitLabel: 'Profit so far',
    rateLabel: 'Rate / Indexer',
    liquidityLabel: 'Liquidity',
    maturityLabel: 'Maturity',
    indexers: {
      IPCA: 'IPCA+',
      SELIC: 'SELIC',
      CDI: 'CDI',
      PREFIXED: 'Fixed rate',
    },
    modal: {
      addTitle: 'New fund or bond',
      addSubtitle: 'Add a new fixed-income instrument to track its returns.',
      editTitle: 'Edit bond / fund',
      editSubtitle:
        'Update the amounts and yield details for this fixed-income holding.',
      closeAria: 'Close fixed-income form',
      nameLabel: 'Fund or bond name',
      namePlaceholder: 'e.g. Treasury IPCA+ 2040',
      indexerLabel: 'Indexer',
      rateLabel: 'Contracted rate',
      ratePlaceholder: 'e.g. IPCA + 6.50% p.a.',
      appliedLabel: 'Invested amount (R$)',
      currentLabel: 'Current value (R$)',
      liquidityLabel: 'Liquidity',
      liquidityPlaceholder: 'e.g. T+0 or at maturity',
      maturityLabel: 'Maturity',
      maturityPlaceholder: 'e.g. Aug/2035',
      cancelButton: 'Cancel',
      saveNewButton: 'Add fund',
      saveEditButton: 'Save changes',
      validationRequired: 'Enter a name and valid numeric amounts.',
    },
  },
  positions: {
    totalPosition: 'Current position',
    totalInvested: 'Total invested',
    totalResult: 'Total P/L',
    averagePrice: 'Average price',
    currentPrice: 'Current quote',
    quantity: 'Quantity',
    result: 'P/L',
    actionsColumn: 'Actions',
    openActionsAria: 'Open actions for {item}',
    viewDetailsHint: 'View lots',
    registerAlertButton: 'Create alert',
    addAssetButton: 'Add asset',
    addPurchaseButton: 'Add purchase',
    lotsSectionTitle: 'Segmented purchases',
    lotsSectionSubtitle:
      'Compare each purchase price against the current quote to decide exactly which lots to sell.',
    lotsCount: '{count} purchases',
    buyPrice: 'Buy price',
    currentLotValue: 'Current value',
    lotResult: 'Lot P/L',
    emptyLotsTitle: 'No purchases recorded',
    emptyLotsDescription: 'Add a new purchase to track your segmented lots.',
    emptyListTitle: 'No assets yet',
    emptyListDescription: 'Click the button above to add your first holding.',
    notFoundTitle: 'Asset not found',
    notFoundDescription: 'We could not find holdings for this asset.',
    menu: {
      title: 'Actions for {item}',
      subtitle: 'Choose what you want to do with this item.',
      closeAria: 'Close actions menu',
      edit: 'Edit',
      editDescription: 'Update quantity or buy price for this lot.',
      sell: 'Sell',
      sellDescription: 'Record the sale and close this position.',
      delete: 'Delete',
      deleteDescription: 'Permanently remove this record from your portfolio.',
    },
    confirm: {
      closeAria: 'Close confirmation',
      cancelButton: 'Cancel',
      deleteTitle: 'Confirm deletion',
      deletePositionDescription:
        'Are you sure you want to delete {item} from your portfolio? This action cannot be undone.',
      deleteLotDescription:
        'Are you sure you want to delete this {item} lot? This action cannot be undone.',
      deleteConfirmButton: 'Confirm delete',
    },
    sellModal: {
      title: 'Sell {ticker}',
      subtitleCrypto:
        'Enter the quantity to sell and select the target conversion currency.',
      subtitleStock:
        'Enter the quantity to sell. Proceeds will be credited to Unapplied Cash.',
      closeAria: 'Close sell modal',
      quantityLabel: 'Quantity to sell',
      quantityPlaceholder: 'Enter quantity',
      availableHint: 'Available: {max} {ticker}',
      maxButton: 'Max',
      conversionCurrencyLabel: 'Convert to currency',
      defaultPreferenceTag: 'Default preference',
      stockDestinationTitle: 'Destination: Unapplied Cash',
      stockDestinationSubtitle:
        'Stock sales are automatically credited to your idle cash balance (BRL).',
      previewLabel: 'Estimated sale preview',
      previewEmpty: 'Enter a valid quantity to preview the estimated value.',
      previewCreditNote: 'Will be added to your Unapplied Cash balance.',
      previewConversionNote: 'Equivalent to {brl} at the current quote.',
      cancelButton: 'Cancel',
      confirmButton: 'Confirm sale',
      validationRequired: 'Enter a quantity greater than zero.',
      validationExceedsMax:
        'Quantity cannot exceed available balance ({max} {ticker}).',
    },
    idleCashFunding: {
      toggleTitle: 'Use idle cash (Unapplied)',
      availableBadge: 'Available: {amount}',
      amountLabel: 'Amount to use from Unapplied Cash (R$)',
      useMaxButton: 'Use max',
      fromIdleLabel: 'From Unapplied Cash',
      externalContributionLabel: 'External contribution',
      remainingIdleLabel: 'Remaining Unapplied Cash',
      noBalanceHint: 'You currently have no Unapplied Cash available.',
      validationExceedsAvailable:
        'Amount cannot exceed your available Unapplied Cash balance.',
      validationExceedsTotal: 'Amount cannot exceed the total purchase amount.',
    },
    formModal: {
      closeAria: 'Close form',
      addAssetTitle: 'Add new asset',
      addAssetSubtitle:
        'Enter your initial purchase details to track this position.',
      addLotTitle: 'New purchase in {ticker}',
      addLotSubtitle:
        'Record another purchase lot to track its segmented price.',
      editLotTitle: 'Edit purchase in {ticker}',
      editLotSubtitle: 'Update the quantity or buy price for this lot.',
      tickerLabel: 'Ticker / Symbol',
      tickerPlaceholder: 'Type to search (e.g. PETR4, BBAS3, BTC)',
      tickerNoResults: 'No assets found for this symbol.',
      nameLabel: 'Asset name',
      nameAutoPlaceholder:
        'Filled automatically when a valid ticker is detected',
      externalQuoteBadge: 'Live quote (API): {price}',
      quantityLabel: 'Quantity',
      quantityPlaceholder: 'e.g. 100 or 0.015',
      buyPriceLabel: 'Buy price (R$)',
      buyPricePlaceholder: 'e.g. 36.50',
      cancelButton: 'Cancel',
      saveAddButton: 'Add',
      saveEditButton: 'Save changes',
      validationRequired: 'Fill in all fields with valid numeric values.',
      validationInvalidTicker:
        'Select or enter a valid ticker from the asset list.',
    },
  },
  stocks: {
    title: 'Stocks',
    subtitle:
      'Track your average buy price and current quote. Click any row to inspect segmented purchases.',
    backToList: 'Back to Stocks',
    assetColumn: 'Stock',
    tableTitle: 'My stocks',
    addButton: 'Add stock',
  },
  crypto: {
    title: 'Cryptocurrencies',
    subtitle:
      'Track your average buy price and current quote. Click any row to inspect segmented purchases.',
    backToList: 'Back to Cryptocurrencies',
    assetColumn: 'Cryptocurrency',
    tableTitle: 'My cryptocurrencies',
    addButton: 'Add crypto',
  },
  unappliedCash: {
    title: 'Unapplied Cash',
    subtitle:
      'Manage idle cash available to fund fixed income, stocks, or cryptocurrency purchases.',
    balanceLabel: 'Available balance',
    readyBadge: 'Ready to invest',
    addBalanceButton: 'Add funds',
    removeBalanceButton: 'Withdraw',
    totalInflows: 'Total inflows',
    totalOutflows: 'Total outflows',
    historyTitle: 'Activity history',
    historySubtitle:
      'Track deposits, withdrawals, stock sale credits, and amounts used in purchases.',
    entriesCount: '{count} entries',
    filters: {
      all: 'All',
      in: 'Inflows',
      out: 'Outflows',
    },
    kinds: {
      deposit: 'Deposit',
      withdraw: 'Withdrawal',
      stock_sale: 'Stock sale',
      asset_purchase: 'Asset purchase',
    },
    defaultNotes: {
      monthlyContribution: 'Monthly cash deposit',
      stockSaleSample: 'Proceeds from selling {ticker}',
      assetPurchaseSample: 'Used balance to buy {ticker}',
      manualDeposit: 'Manual balance deposit',
      manualWithdraw: 'Manual balance withdrawal',
    },
    balanceAfterLabel: 'Balance: {balance}',
    emptyHistoryTitle: 'No activity found',
    emptyHistoryDescription:
      'Add or withdraw funds above, or clear the selected filter.',
    modal: {
      addTitle: 'Add funds',
      addSubtitle:
        'Enter the amount you want to add to your Unapplied Cash balance.',
      removeTitle: 'Withdraw funds',
      removeSubtitle:
        'Enter the amount you want to remove from your Unapplied Cash balance.',
      closeAria: 'Close cash movement modal',
      amountLabel: 'Amount (R$)',
      amountPlaceholder: 'e.g. 1500.00',
      availableHint: 'Available to withdraw: {amount}',
      maxButton: 'Max',
      noteLabel: 'Description (optional)',
      noteAddPlaceholder: 'e.g. Monthly deposit, reserve...',
      noteRemovePlaceholder: 'e.g. Transfer to checking account...',
      cancelButton: 'Cancel',
      confirmAddButton: 'Add funds',
      confirmRemoveButton: 'Withdraw funds',
      validationRequired: 'Enter an amount greater than zero.',
      validationExceedsBalance:
        'Amount cannot exceed your available balance ({amount}).',
    },
  },
  profile: {
    title: 'Profile',
    subtitle: 'Manage your account, display preferences, and security.',
    memberRole: 'Personal investor',
    openAction: 'Open',
    options: {
      preferences: {
        title: 'Preferences',
        description:
          'Configure app theme (dark, light, or device) and display language.',
      },
      personalData: {
        title: 'Personal info',
        description: 'Update your name, sign-in email, and profile photo.',
      },
      security: {
        title: 'Security & password',
        description: 'Change your password and manage account verification.',
      },
      integrations: {
        title: 'Integrations',
        description: 'Manage Binance API keys and brokerage connections.',
      },
      notifications: {
        title: 'Notifications & alerts',
        description: 'Choose how to receive price alerts and activity updates.',
      },
      privacy: {
        title: 'Privacy',
        description: 'Control sensitive balance masking and local settings.',
      },
    },
  },
  preferences: {
    title: 'Preferences',
    subtitle: 'Customize the visual theme and language for Invest.',
    backToProfile: 'Back to Profile',
    themeSectionTitle: 'App theme',
    themeSectionSubtitle:
      'Choose dark, light, or follow your device color scheme automatically.',
    themeOptions: {
      dark: {
        title: 'Dark',
        description: 'Deep navy aesthetic with crisp financial contrast.',
      },
      light: {
        title: 'Light',
        description: 'Bright, clean surfaces for well-lit environments.',
      },
      system: {
        title: 'Device',
        description: 'Syncs automatically with your operating system theme.',
      },
    },
    languageSectionTitle: 'Language',
    languageSectionSubtitle:
      'Select the display language for menus, labels, and number formatting.',
    cryptoCurrencySectionTitle: 'Default conversion currency (Crypto)',
    cryptoCurrencySectionSubtitle:
      'Choose the default currency to convert proceeds into when selling cryptocurrencies. Stock sales always go to Unapplied Cash (BRL).',
    cryptoCurrencies: {
      USDT: {
        name: 'Tether USD',
        description: 'Standard stablecoin for crypto exchange liquidity.',
      },
      BRL: {
        name: 'Brazilian Real',
        description: 'Direct conversion to local currency (R$).',
      },
      USDC: {
        name: 'USD Coin',
        description: 'Dollar-backed stablecoin with deep liquidity.',
      },
      USD: {
        name: 'US Dollar',
        description: 'Conversion to fiat US Dollars (US$).',
      },
    },
    savedLocallyHint:
      'Your preferences take effect immediately and are saved in your browser.',
  },
  alerts: {
    title: 'Alerts',
    subtitle:
      'Track your active and triggered price alerts configured for automatic selling.',
    addButton: 'Add alert',
    tableTitle: 'Alerts list',
    countLabel: '{count} alerts',
    createdBanner: 'Alert created for {ticker} successfully!',
    columns: {
      asset: 'Asset',
      rule: 'Rule & target price',
      sellAction: 'Configured sale',
      status: 'Status',
      actions: 'Actions',
    },
    kinds: {
      stock: 'Stock',
      crypto: 'Crypto',
    },
    conditions: {
      ABOVE: 'Above',
      BELOW: 'Below',
    },
    statuses: {
      active: 'Active',
      triggered: 'Triggered',
    },
    destinationUnapplied: 'Unapplied Cash',
    emptyTitle: 'No alerts yet',
    emptyDescription: 'Click "Add alert" to create your first price trigger.',
    menu: {
      title: 'Alert actions ({ticker})',
      subtitle: 'Choose what you want to do with this alert.',
      closeAria: 'Close alert actions menu',
      edit: 'Edit',
      editDescription: 'Update target price, condition, or sell quantity.',
      delete: 'Delete',
      deleteDescription: 'Permanently remove this alert.',
    },
    confirmDelete: {
      title: 'Delete alert',
      description:
        'Are you sure you want to delete the alert configured for {ticker}?',
      confirmButton: 'Confirm delete',
      cancelButton: 'Cancel',
      closeAria: 'Close delete confirmation',
    },
    form: {
      addTitle: 'New alert',
      addSubtitle:
        'Select the investment type to configure your price rule and sale amount.',
      editTitle: 'Edit alert',
      editSubtitle:
        'Update the rule, target price, or configured sell quantity.',
      closeAria: 'Close alert form',
      investmentTypeLabel: 'Investment type',
      investmentTypes: {
        stock: 'Stocks',
        crypto: 'Cryptocurrencies',
      },
      selectTypePrompt:
        'Select Stocks or Cryptocurrencies above to reveal the alert fields.',
      ruleLabel: 'Alert rule',
      targetPriceLabel: 'Target price (R$)',
      targetPricePlaceholder: 'e.g. 42.00 or 550000.00',
      sellQuantityLabel: 'Quantity to sell',
      sellQuantityPlaceholder: 'e.g. 100 or 0.006',
      conversionCurrencyLabel: 'Convert to currency',
      stockDestinationNote:
        'When triggered, stock sale proceeds will be credited to Unapplied Cash (BRL).',
      cancelButton: 'Cancel',
      saveNewButton: 'Save alert',
      saveEditButton: 'Save changes',
      validationSelectType: 'Select an investment type.',
      validationInvalidTicker: 'Select a valid asset from the list.',
      validationInvalidValues:
        'Enter a target price and sell quantity greater than zero.',
    },
  },
}
