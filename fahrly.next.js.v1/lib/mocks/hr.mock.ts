import type { Employee } from "@/app/(routes)/hr/_types";

export const mockEmployees: Employee[] = [
  {
    id: "e1",
    name: "Max Mustermann",
    role: "Fahrer",
    department: "Logistik",
    status: "Aktiv",
    contact: {
      phone: "+49 151 12345678",
      email: "max.mustermann@fahrly.de",
    },
    assignedVehicle: "VW Caddy (B-AB 1234)",
    startDate: "2020-01-15",
    salary: {
      type: "Stundenlohn",
      amount: 18.5,
      currency: "EUR",
    },
    compliance: { notes: "—" },
  },
  {
    id: "e2",
    name: "Anna Schulz",
    role: "Dispatcher",
    department: "Operations",
    status: "Aktiv",
    contact: {
      phone: "+49 171 98765432",
      email: "anna.schulz@fahrly.de",
    },
    assignedVehicle: null,
    startDate: "2021-06-01",
    salary: {
      type: "Monatsgehalt",
      amount: 3200,
      currency: "EUR",
    },
    compliance: { notes: "—" },
  },
  {
    id: "e3",
    name: "Tim Becker",
    role: "Fahrer",
    department: "Logistik",
    status: "Inaktiv",
    contact: {
      phone: "+49 160 5556677",
      email: "tim.becker@fahrly.de",
    },
    assignedVehicle: "BMW 5er (B-BM 5005)",
    startDate: "2019-03-20",
    salary: {
      type: "Stundenlohn",
      amount: 19.0,
      currency: "EUR",
    },
    compliance: { notes: "—" },
  },
];

