export type UserRole =
  | "Admin"
  | "HR"
  | "Fleet Manager"
  | "Dispatcher"
  | "Driver"
  | "Accountant"
  | "Geschäftsführer";

export type TeamType = "HR" | "Fleet" | "Ops";

export type Profile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string; // read-only
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  company: string;
  location: string;
  team: TeamType;
  managerId?: string;
};

export type ManagerOption = {
  id: string;
  name: string;
  role: UserRole;
};

