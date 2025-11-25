import type { Profile, ManagerOption } from "@/app/(routes)/profile/_types";

export const mockManagers: ManagerOption[] = [
  { id: "m1", name: "Anna Schmidt", role: "Geschäftsführer" },
  { id: "m2", name: "Lukas Weber", role: "Fleet Manager" },
  { id: "m3", name: "Sophie Keller", role: "HR" },
];

export const mockProfile: Profile = {
  id: "u1",
  firstName: "Max",
  lastName: "Mustermann",
  email: "max@fahrly.app",
  phone: "+49 151 1234567",
  role: "Driver",
  avatarUrl: "",
  company: "Fahrly GmbH",
  location: "Berlin Depot",
  team: "Ops",
  managerId: "m2",
};

