import type {
  OrgSettings,
  RolesConfig,
  UserRecord,
  Invitation,
  IntegrationStatus,
  NotificationSettings,
  PaymentSettings,
  InvoiceRecord,
} from "@/app/(routes)/settings/_types";

export const mockOrgSettings: OrgSettings = {
  companyName: "Fahrly GmbH",
  legalForm: "GmbH",
  addressLine1: "Musterstraße 12",
  postalCode: "10115",
  city: "Berlin",
  country: "Deutschland",
  defaultLocation: "Berlin Depot",
  timezone: "Europe/Berlin",
  currency: "EUR",
  vatEnabledByDefault: true,
  vatRatePct: 19,
};

export const mockRolesConfig: RolesConfig = {
  "Admin": {
    viewFleet: true, editFleet: true,
    viewHR: true, editHR: true,
    viewPayroll: true, approveTimesheets: true,
    manageUsers: true,
  },
  "HR": {
    viewFleet: false, editFleet: false,
    viewHR: true, editHR: true,
    viewPayroll: true, approveTimesheets: true,
    manageUsers: false,
  },
  "Fleet Manager": {
    viewFleet: true, editFleet: true,
    viewHR: false, editHR: false,
    viewPayroll: false, approveTimesheets: false,
    manageUsers: false,
  },
  "Dispatcher": {
    viewFleet: true, editFleet: false,
    viewHR: false, editHR: false,
    viewPayroll: false, approveTimesheets: false,
    manageUsers: false,
  },
  "Driver": {
    viewFleet: false, editFleet: false,
    viewHR: false, editHR: false,
    viewPayroll: false, approveTimesheets: false,
    manageUsers: false,
  },
  "Accountant": {
    viewFleet: false, editFleet: false,
    viewHR: true, editHR: false,
    viewPayroll: true, approveTimesheets: false,
    manageUsers: false,
  },
  "Geschäftsführer": {
    viewFleet: true, editFleet: true,
    viewHR: true, editHR: true,
    viewPayroll: true, approveTimesheets: true,
    manageUsers: true,
  },
};

export const mockUsers: UserRecord[] = [
  {
    id: "u1",
    name: "Anna Schmidt",
    email: "anna@fahrly.app",
    role: "Geschäftsführer",
    team: "Ops",
    location: "Berlin Depot",
    status: "Aktiv",
  },
  {
    id: "u2",
    name: "Lukas Weber",
    email: "lukas@fahrly.app",
    role: "Fleet Manager",
    team: "Fleet",
    location: "Berlin Depot",
    status: "Aktiv",
  },
  {
    id: "u3",
    name: "Sophie Keller",
    email: "sophie@fahrly.app",
    role: "HR",
    team: "HR",
    location: "Berlin Depot",
    status: "Aktiv",
  },
];

export const mockInvitations: Invitation[] = [
  {
    id: "i1",
    email: "newdriver@fahrly.app",
    role: "Driver",
    invitedAt: "2025-11-20",
    status: "Pending",
  },
];

export const mockIntegrations: IntegrationStatus[] = [
  {
    key: "Samsara",
    connected: false,
  },
];

export const mockNotifications: NotificationSettings = {
  maintenanceDue: true,
  tuvInsuranceDue: true,
  missingTimesheets: true,
  payrollReady: true,
  channelEmail: true,
};

export const mockPaymentSettings: PaymentSettings = {
  plan: "Pro",
  seatsUsed: 3,
  seatsLimit: 10,
  billingCycle: "monthly",
  nextPaymentDate: "2025-12-01",
  nextPaymentAmount: 129.0,
  paymentMethod: "Kreditkarte",
  billingEmail: "billing@fahrly.app",
  vatId: "DE123456789",
  reverseCharge: false,
  billingAddressSameAsCompany: true,
  billingAddressLine1: "Musterstraße 12",
  billingPostalCode: "10115",
  billingCity: "Berlin",
  billingCountry: "Deutschland",
};

export const mockInvoices: InvoiceRecord[] = [
  {
    id: "inv1",
    periodLabel: "Oktober 2025",
    amount: 129.0,
    status: "Paid",
    issuedAt: "2025-10-01",
  },
  {
    id: "inv2",
    periodLabel: "November 2025",
    amount: 129.0,
    status: "Open",
    issuedAt: "2025-11-01",
  },
];

