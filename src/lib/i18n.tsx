"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Language = "en" | "pt";

const translations = {
  en: {
    actions: "Actions",
    active: "ACTIVE",
    allCustomers: "All customers",
    allIntegrations: "All integrations",
    api: "API",
    cancel: "Cancel",
    couldNotLoadCustomer: "Could not load this customer.",
    couldNotLoadCustomers: "Could not load customers.",
    couldNotLoadDashboard: "Could not load dashboard data.",
    couldNotLoadIntegrations: "Could not load integrations.",
    couldNotLoadLogs: "Could not load integration logs.",
    couldNotLoadSync: "Could not load sync status data.",
    created: "Created",
    createCustomer: "Create customer",
    createCustomerDescription: "Add a customer that can be synchronized with configured integrations.",
    customers: "Customers",
    customersDescription: "Manage customer records and launch sync jobs.",
    dashboard: "Dashboard",
    dataIntegrationControl: "Data integration control",
    deleted: "DELETED",
    edit: "Edit",
    editCustomer: "Edit customer",
    editCustomerDescription: "Update customer identity fields used during sync.",
    email: "Email",
    error: "Error",
    companyName: "Company name",
    documentLabel: "Document",
    failed: "Failed",
    integration: "Integration",
    integrationLogs: "Integration logs",
    integrations: "Integrations",
    integrationsDescription: "Review the integration endpoints configured in the backend.",
    language: "Language",
    lastSynced: "Last synced",
    loadingCustomer: "Loading customer...",
    loadingCustomers: "Loading customers...",
    loadingDashboard: "Loading dashboard summary...",
    loadingData: "Loading data...",
    loadingIntegrations: "Loading integrations...",
    loadingLogs: "Loading integration logs...",
    loadingSync: "Loading sync status...",
    logs: "Logs",
    logsDescription: "Inspect sync attempts, failures and operational events.",
    message: "Message",
    name: "Name",
    never: "Never",
    noCustomers: "No customers found",
    noCustomersMessage: "Create the first customer to start syncing data.",
    noDataYet: "No data yet",
    noDataYetMessage: "Create customers and run sync operations to populate the dashboard.",
    noIntegrations: "No integrations found",
    noIntegrationsMessage: "Create integrations in the API to make them available here.",
    noLogs: "No logs yet",
    noLogsMessage: "Sync activity will appear after jobs are processed.",
    noMessage: "No message",
    noSyncStatuses: "No sync statuses found",
    noSyncStatusesMessage: "Select another customer or trigger a sync job.",
    none: "None",
    notAvailable: "Not available",
    notSet: "Not set",
    operationsDashboard: "Operations dashboard",
    pending: "Pending",
    phone: "Phone",
    provider: "Provider",
    reprocessFailed: "Reprocess failed",
    reprocessPending: "Reprocess pending",
    saveChanges: "Save changes",
    saveCustomerError: "Could not save the customer. Check the API and try again.",
    saving: "Saving...",
    selectedCustomer: "Selected customer",
    status: "Status",
    successful: "Successful",
    success: "Success",
    syncAll: "Sync all",
    syncCustomer: "Sync customer",
    syncHealth: "Sync health",
    syncHealthDescription: "Current operational status across customers and integrations.",
    syncOneIntegration: "Sync one integration",
    syncStatus: "Sync Status",
    syncStatusTitle: "Sync status",
    syncStatusDescription: "Track customer sync jobs and reprocess pending or failed records.",
    tryAgain: "Try again",
    type: "Type",
    unknown: "UNKNOWN",
  },
  pt: {
    actions: "Ações",
    active: "ATIVO",
    allCustomers: "Todos os clientes",
    allIntegrations: "Todas as integrações",
    api: "API",
    cancel: "Cancelar",
    couldNotLoadCustomer: "Não foi possível carregar este cliente.",
    couldNotLoadCustomers: "Não foi possível carregar os clientes.",
    couldNotLoadDashboard: "Não foi possível carregar os dados do dashboard.",
    couldNotLoadIntegrations: "Não foi possível carregar as integrações.",
    couldNotLoadLogs: "Não foi possível carregar os logs de integração.",
    couldNotLoadSync: "Não foi possível carregar os status de sincronização.",
    created: "Criado em",
    createCustomer: "Criar cliente",
    createCustomerDescription: "Adicione um cliente que pode ser sincronizado com as integrações configuradas.",
    customers: "Clientes",
    customersDescription: "Gerencie registros de clientes e dispare sincronizações.",
    dashboard: "Dashboard",
    dataIntegrationControl: "Controle de integração de dados",
    deleted: "EXCLUÍDO",
    edit: "Editar",
    editCustomer: "Editar cliente",
    editCustomerDescription: "Atualize os campos de identidade usados durante a sincronização.",
    email: "Email",
    error: "Erro",
    companyName: "Empresa",
    documentLabel: "Documento",
    failed: "Falhas",
    integration: "Integração",
    integrationLogs: "Logs de integração",
    integrations: "Integrações",
    integrationsDescription: "Revise as integrações configuradas no backend.",
    language: "Idioma",
    lastSynced: "Última sincronização",
    loadingCustomer: "Carregando cliente...",
    loadingCustomers: "Carregando clientes...",
    loadingDashboard: "Carregando resumo do dashboard...",
    loadingData: "Carregando dados...",
    loadingIntegrations: "Carregando integrações...",
    loadingLogs: "Carregando logs de integração...",
    loadingSync: "Carregando status de sincronização...",
    logs: "Logs",
    logsDescription: "Inspecione tentativas de sincronização, falhas e eventos operacionais.",
    message: "Mensagem",
    name: "Nome",
    never: "Nunca",
    noCustomers: "Nenhum cliente encontrado",
    noCustomersMessage: "Crie o primeiro cliente para começar a sincronizar dados.",
    noDataYet: "Sem dados ainda",
    noDataYetMessage: "Crie clientes e execute sincronizações para preencher o dashboard.",
    noIntegrations: "Nenhuma integração encontrada",
    noIntegrationsMessage: "Crie integrações na API para disponibilizá-las aqui.",
    noLogs: "Nenhum log ainda",
    noLogsMessage: "As atividades de sincronização aparecerão depois que os jobs forem processados.",
    noMessage: "Sem mensagem",
    noSyncStatuses: "Nenhum status de sincronização encontrado",
    noSyncStatusesMessage: "Selecione outro cliente ou dispare uma sincronização.",
    none: "Nenhum",
    notAvailable: "Indisponível",
    notSet: "Não definido",
    operationsDashboard: "Dashboard operacional",
    pending: "Pendentes",
    phone: "Telefone",
    provider: "Provedor",
    reprocessFailed: "Reprocessar falhas",
    reprocessPending: "Reprocessar pendentes",
    saveChanges: "Salvar alterações",
    saveCustomerError: "Não foi possível salvar o cliente. Verifique a API e tente novamente.",
    saving: "Salvando...",
    selectedCustomer: "Cliente selecionado",
    status: "Status",
    successful: "Sucesso",
    success: "Sucesso",
    syncAll: "Sincronizar tudo",
    syncCustomer: "Sincronizar cliente",
    syncHealth: "Saúde da sincronização",
    syncHealthDescription: "Status operacional atual entre clientes e integrações.",
    syncOneIntegration: "Sincronizar uma integração",
    syncStatus: "Status de sync",
    syncStatusTitle: "Status de sincronização",
    syncStatusDescription: "Acompanhe jobs de sincronização e reprocesse registros pendentes ou com falha.",
    tryAgain: "Tentar novamente",
    type: "Tipo",
    unknown: "DESCONHECIDO",
  },
} as const;

type TranslationKey = keyof typeof translations.en;

type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    const stored = window.localStorage.getItem("dabisync-language");
    return stored === "en" || stored === "pt" ? stored : "en";
  });

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("dabisync-language", nextLanguage);
    document.documentElement.lang = nextLanguage === "pt" ? "pt-BR" : "en";
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === "en" ? "pt" : "en"),
      t: (key) => translations[language][key],
    }),
    [language, setLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
