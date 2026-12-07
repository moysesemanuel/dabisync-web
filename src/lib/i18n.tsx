"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

type Language = "en" | "pt";
const LANGUAGE_STORAGE_KEY = "dabisync-language";
const LANGUAGE_CHANGE_EVENT = "dabisync-language-change";

const translations = {
  en: {
    actions: "Actions",
    active: "ACTIVE",
    allCustomers: "All customers",
    allIdentities: "All identities",
    allIntegrations: "All integrations",
    allPlatforms: "All platforms",
    api: "API",
    cancel: "Cancel",
    couldNotLoadCustomer: "Could not load this customer.",
    couldNotLoadCustomers: "Could not load customers.",
    couldNotLoadCoursesEnrollments: "Could not load courses and enrollments.",
    couldNotLoadDashboard: "Could not load dashboard data.",
    couldNotLoadIntegrations: "Could not load integrations.",
    couldNotLoadLogs: "Could not load integration logs.",
    couldNotLoadSync: "Could not load sync status data.",
    course: "Course",
    courseEnrollmentActions: "Course enrollment actions",
    courseEnrollmentActionsDescription: "Sync sandbox courses and link identities to platform courses.",
    courseEnrollments: "Course enrollments",
    courseEnrollmentsDescription: "Track identity links to platform courses and their sync status.",
    coursesEnrollments: "Courses / Enrollments",
    coursesEnrollmentsPageDescription: "Manage platform courses and identity course enrollments.",
    created: "Created",
    createEnrollment: "Create enrollment",
    createCustomer: "Create customer",
    createCustomerDescription: "Add a customer that can be synchronized with configured integrations.",
    creating: "Creating...",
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
    externalCourseId: "External course ID",
    companyName: "Company name",
    documentLabel: "Document",
    failed: "Failed",
    identity: "Identity",
    integration: "Integration",
    integrationLogs: "Integration logs",
    integrations: "Integrations",
    integrationsDescription: "Review the integration endpoints configured in the backend.",
    language: "Language",
    lastSynced: "Last synced",
    loadingCustomer: "Loading customer...",
    loadingCustomers: "Loading customers...",
    loadingCoursesEnrollments: "Loading courses and enrollments...",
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
    noCourses: "No courses found",
    noCoursesMessage: "Sync sandbox courses from a platform or create courses in the API.",
    noDataYet: "No data yet",
    noDataYetMessage: "Create customers and run sync operations to populate the dashboard.",
    noEnrollments: "No enrollments found",
    noEnrollmentsMessage: "Select an identity and course to create the first enrollment.",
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
    platform: "Platform",
    platformCourses: "Platform courses",
    platformCoursesDescription: "Courses available in each platform, including Moodle sandbox courses.",
    provider: "Provider",
    reprocessFailed: "Reprocess failed",
    reprocessEnrollment: "Reprocess",
    reprocessPending: "Reprocess pending",
    role: "Role",
    saveChanges: "Save changes",
    saveCustomerError: "Could not save the customer. Check the API and try again.",
    saving: "Saving...",
    selectedCustomer: "Selected customer",
    selectedPlatform: "Selected platform",
    selectCourse: "Select a course",
    school: "School",
    schoolClass: "Class",
    shortName: "Short name",
    status: "Status",
    successful: "Successful",
    success: "Success",
    syncAll: "Sync all",
    syncCustomer: "Sync customer",
    syncEnrollment: "Sync",
    syncHealth: "Sync health",
    syncHealthDescription: "Current operational status across customers and integrations.",
    syncOneIntegration: "Sync one integration",
    syncSandboxCourses: "Sync sandbox courses",
    syncing: "Syncing...",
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
    allIdentities: "Todas as identidades",
    allIntegrations: "Todas as integrações",
    allPlatforms: "Todas as plataformas",
    api: "API",
    cancel: "Cancelar",
    couldNotLoadCustomer: "Não foi possível carregar este cliente.",
    couldNotLoadCustomers: "Não foi possível carregar os clientes.",
    couldNotLoadCoursesEnrollments: "Não foi possível carregar cursos e matrículas.",
    couldNotLoadDashboard: "Não foi possível carregar os dados do dashboard.",
    couldNotLoadIntegrations: "Não foi possível carregar as integrações.",
    couldNotLoadLogs: "Não foi possível carregar os logs de integração.",
    couldNotLoadSync: "Não foi possível carregar os status de sincronização.",
    course: "Curso",
    courseEnrollmentActions: "Ações de matrícula",
    courseEnrollmentActionsDescription: "Sincronize cursos sandbox e vincule identidades a cursos de plataforma.",
    courseEnrollments: "Matrículas em cursos",
    courseEnrollmentsDescription: "Acompanhe vínculos entre identidades e cursos de plataforma.",
    coursesEnrollments: "Cursos / Matrículas",
    coursesEnrollmentsPageDescription: "Gerencie cursos de plataforma e matrículas de identidades.",
    created: "Criado em",
    createEnrollment: "Criar matrícula",
    createCustomer: "Criar cliente",
    createCustomerDescription: "Adicione um cliente que pode ser sincronizado com as integrações configuradas.",
    creating: "Criando...",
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
    externalCourseId: "ID externo do curso",
    companyName: "Empresa",
    documentLabel: "Documento",
    failed: "Falhas",
    identity: "Identidade",
    integration: "Integração",
    integrationLogs: "Logs de integração",
    integrations: "Integrações",
    integrationsDescription: "Revise as integrações configuradas no backend.",
    language: "Idioma",
    lastSynced: "Última sincronização",
    loadingCustomer: "Carregando cliente...",
    loadingCustomers: "Carregando clientes...",
    loadingCoursesEnrollments: "Carregando cursos e matrículas...",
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
    noCourses: "Nenhum curso encontrado",
    noCoursesMessage: "Sincronize cursos sandbox de uma plataforma ou crie cursos na API.",
    noDataYet: "Sem dados ainda",
    noDataYetMessage: "Crie clientes e execute sincronizações para preencher o dashboard.",
    noEnrollments: "Nenhuma matrícula encontrada",
    noEnrollmentsMessage: "Selecione uma identidade e um curso para criar a primeira matrícula.",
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
    platform: "Plataforma",
    platformCourses: "Cursos da plataforma",
    platformCoursesDescription: "Cursos disponíveis em cada plataforma, incluindo cursos sandbox do Moodle.",
    provider: "Provedor",
    reprocessFailed: "Reprocessar falhas",
    reprocessEnrollment: "Reprocessar",
    reprocessPending: "Reprocessar pendentes",
    role: "Papel",
    saveChanges: "Salvar alterações",
    saveCustomerError: "Não foi possível salvar o cliente. Verifique a API e tente novamente.",
    saving: "Salvando...",
    selectedCustomer: "Cliente selecionado",
    selectedPlatform: "Plataforma selecionada",
    selectCourse: "Selecione um curso",
    school: "Escola",
    schoolClass: "Turma",
    shortName: "Nome curto",
    status: "Status",
    successful: "Sucesso",
    success: "Sucesso",
    syncAll: "Sincronizar tudo",
    syncCustomer: "Sincronizar cliente",
    syncEnrollment: "Sincronizar",
    syncHealth: "Saúde da sincronização",
    syncHealthDescription: "Status operacional atual entre clientes e integrações.",
    syncOneIntegration: "Sincronizar uma integração",
    syncSandboxCourses: "Sincronizar cursos sandbox",
    syncing: "Sincronizando...",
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

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "pt";
}

function getStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return isLanguage(stored) ? stored : "en";
}

function subscribeToLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
  };
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribeToLanguage, getStoredLanguage, () => "en");

  const setLanguage = useCallback((nextLanguage: Language) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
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
