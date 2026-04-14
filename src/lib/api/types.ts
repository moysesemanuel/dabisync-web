export type SyncStatusValue = "PENDING" | "SUCCESS" | "FAILED";

export type Customer = {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  document?: string | null;
  companyName?: string | null;
  isActive?: boolean | null;
  status?: string | null;
  deletedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type CustomerPayload = {
  name: string;
  email: string;
  phone?: string;
  document?: string;
  companyName?: string;
};

export type Integration = {
  id: string;
  name: string;
  type?: string | null;
  provider?: string | null;
  status?: string | null;
  createdAt?: string | null;
};

export type IntegrationLog = {
  id: string;
  customerId?: string | null;
  customer?: Customer | null;
  customerName?: string | null;
  integrationId?: string | null;
  integration?: Integration | null;
  integrationName?: string | null;
  status: SyncStatusValue;
  message?: string | null;
  errorMessage?: string | null;
  createdAt?: string | null;
};

export type CustomerSyncStatus = {
  id: string;
  customerId: string;
  customer?: Customer | null;
  customerName?: string | null;
  integrationId?: string | null;
  integration?: Integration | null;
  integrationName?: string | null;
  status: SyncStatusValue;
  lastSyncedAt?: string | null;
  lastError?: string | null;
  errorMessage?: string | null;
};

export type DashboardSummary = {
  customers: number;
  integrations: number;
  pending: number;
  success: number;
  failed: number;
};
