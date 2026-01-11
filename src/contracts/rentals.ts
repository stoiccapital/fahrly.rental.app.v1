// Rentals domain contract
// Branded ID types for rental management

import type { VehicleId, CustomerId, Money } from "./fleet";

export type RentalId = string & { readonly __brand: "RentalId" };

export type RentalStatus = "PENDING" | "ACTIVE" | "COMPLETED" | "CANCELLED";

export type Rental = {
  id: RentalId;
  vehicleId: VehicleId;
  customerId: CustomerId;
  status: RentalStatus;
  startDate: string;
  endDate: string;
  dailyRate: Money;
  totalAmount: Money;
  deposit: Money;
  pickupLocation: string;
  returnLocation: string;
  createdAt: string;
  updatedAt: string;
};

export type RentalRow = Rental;

