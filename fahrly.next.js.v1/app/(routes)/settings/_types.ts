export type Currency = "EUR" | "CHF";

export type TeamType = "HR" | "Fleet" | "Ops";

export type OrgSettings = {
  companyName: string;
  legalForm: string;
  addressLine1: string;
  postalCode: string;
  city: string;
  country: string;
  defaultLocation: string;
  timezone: string;
  currency: Currency;
  vatEnabledByDefault: boolean;
  vatRatePct: number;
};

export type RoleKey =
  | "Admin"
  | "HR"
  | "Fleet Manager"
  | "Dispatcher"
  | "Driver"
  | "Accountant"
  | "Geschäftsführer";

export type RolePermissions = {
  viewFleet: boolean;
  editFleet: boolean;
  viewHR: boolean;
  editHR: boolean;
  viewPayroll: boolean;
  approveTimesheets: boolean;
  manageUsers: boolean;
};

export type RolesConfig = Record<RoleKey, RolePermissions>;

export type UserStatus = "Aktiv" | "Inaktiv";

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  team: TeamType;
  location: string;
  status: UserStatus;
};

export type Invitation = {
  id: string;
  email: string;
  role: RoleKey;
  invitedAt: string;
  status: "Pending" | "Accepted" | "Expired";
};

export type IntegrationKey = "Samsara";

export type IntegrationStatus = {
  key: IntegrationKey;
  connected: boolean;
  accountName?: string;
  lastSyncAt?: string;
};

export type NotificationSettings = {
  maintenanceDue: boolean;
  tuvInsuranceDue: boolean;
  missingTimesheets: boolean;
  payrollReady: boolean;
  channelEmail: boolean;
};

export type PlanKey = "Free" | "Pro" | "Enterprise";

export type PaymentSettings = {
  plan: PlanKey;
  seatsUsed: number;
  seatsLimit: number;
  billingCycle: "monthly" | "yearly";
  nextPaymentDate: string;
  nextPaymentAmount: number;
  paymentMethod: "Kreditkarte" | "SEPA" | "Rechnung";
  billingEmail: string;
  vatId?: string;
  reverseCharge: boolean;
  billingAddressSameAsCompany: boolean;
  billingAddressLine1: string;
  billingPostalCode: string;
  billingCity: string;
  billingCountry: string;
};

export type InvoiceRecord = {
  id: string;
  periodLabel: string;
  amount: number;
  status: "Paid" | "Open";
  issuedAt: string;
};

