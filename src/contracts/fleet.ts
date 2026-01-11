// Fleet domain contract
// Branded ID types and shared types for vehicle management

export type VehicleId = string & { readonly __brand: "VehicleId" };

export type CustomerId = string & { readonly __brand: "CustomerId" };

export type Money = {
  amount: number;
  currency: "EUR" | "USD" | "CHF";
};

export type VehicleStatus = "AVAILABLE" | "RENTED" | "MAINTENANCE" | "DAMAGED" | "RETIRED";

export type VehicleType = "SEDAN" | "SUV" | "VAN" | "TRUCK" | "LUXURY";

export type Vehicle = {
  id: VehicleId;
  licensePlate: string;
  make: string;
  model: string;
  year: number;
  type: VehicleType;
  status: VehicleStatus;
  mileage: number;
  dailyRate: Money;
  location: string;
  createdAt: string;
  updatedAt: string;
};

export type VehicleRow = Vehicle;

