"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useRentalsStore } from "@/state/rentals.store";
import { useFleetStore } from "@/state/fleet.store";
import { useAuditStore } from "@/state/audit.store";
import type { RentalStatus } from "@/contracts/rentals";
import type { VehicleId, CustomerId, Money } from "@/contracts/fleet";

export interface CreateRentalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateRentalModal({ open, onOpenChange }: CreateRentalModalProps) {
  const { create } = useRentalsStore();
  const { vehicles } = useFleetStore();
  const { append } = useAuditStore();

  const [vehicleId, setVehicleId] = useState<VehicleId | "">("");
  const [customerId, setCustomerId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dailyRateAmount, setDailyRateAmount] = useState("");
  const [dailyRateCurrency, setDailyRateCurrency] = useState<Money["currency"]>("EUR");
  const [pickupLocation, setPickupLocation] = useState("");
  const [returnLocation, setReturnLocation] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!vehicleId) newErrors.vehicleId = "Vehicle is required";
    if (!customerId.trim()) newErrors.customerId = "Customer ID is required";
    if (!startDate) newErrors.startDate = "Start date is required";
    if (!endDate) newErrors.endDate = "End date is required";
    if (startDate && endDate && new Date(startDate) >= new Date(endDate)) {
      newErrors.endDate = "End date must be after start date";
    }
    if (!dailyRateAmount || parseFloat(dailyRateAmount) <= 0) {
      newErrors.dailyRate = "Daily rate must be greater than 0";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) || 1;
    const dailyRate: Money = {
      amount: parseFloat(dailyRateAmount),
      currency: dailyRateCurrency,
    };
    const totalAmount: Money = {
      amount: dailyRate.amount * days,
      currency: dailyRateCurrency,
    };
    const deposit: Money = {
      amount: totalAmount.amount * 0.3, // 30% deposit
      currency: dailyRateCurrency,
    };

    const rental = create({
      vehicleId: vehicleId as VehicleId,
      customerId: customerId.trim() as CustomerId,
      status: "PENDING" as RentalStatus,
      startDate: start.toISOString(),
      endDate: end.toISOString(),
      dailyRate,
      totalAmount,
      deposit,
      pickupLocation: pickupLocation.trim() || "Default Location",
      returnLocation: returnLocation.trim() || "Default Location",
    });

    append({
      action: "CREATE",
      entityType: "RENTAL",
      entityId: rental.id,
      summary: `Created rental ${rental.id} for vehicle ${vehicleId}`,
      actor: "local",
      diff: {
        after: {
          vehicleId: rental.vehicleId,
          customerId: rental.customerId,
          status: rental.status,
        },
      },
    });

    // Reset form
    setVehicleId("");
    setCustomerId("");
    setStartDate("");
    setEndDate("");
    setDailyRateAmount("");
    setDailyRateCurrency("EUR");
    setPickupLocation("");
    setReturnLocation("");
    setErrors({});
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="New Rental"
      description="Create a new rental booking"
      footer={
        <>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="create-rental-form"
            className="px-4 py-2 text-sm font-medium bg-[var(--surface-default)] border border-[var(--border-default)] rounded text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            Create
          </button>
        </>
      }
    >
      <form id="create-rental-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Vehicle *
          </label>
          <select
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value as VehicleId)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <option value="">Select a vehicle</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.licensePlate} - {v.make} {v.model}
              </option>
            ))}
          </select>
          {errors.vehicleId && (
            <p className="mt-1 text-sm text-red-600">{errors.vehicleId}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Customer ID *
          </label>
          <input
            type="text"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            placeholder="c1"
          />
          {errors.customerId && (
            <p className="mt-1 text-sm text-red-600">{errors.customerId}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Start Date *
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
            {errors.startDate && (
              <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              End Date *
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
            {errors.endDate && (
              <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Daily Rate *
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              step="0.01"
              value={dailyRateAmount}
              onChange={(e) => setDailyRateAmount(e.target.value)}
              className="flex-1 px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
              placeholder="0.00"
            />
            <select
              value={dailyRateCurrency}
              onChange={(e) => setDailyRateCurrency(e.target.value as Money["currency"])}
              className="px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
              <option value="CHF">CHF</option>
            </select>
          </div>
          {errors.dailyRate && (
            <p className="mt-1 text-sm text-red-600">{errors.dailyRate}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Pickup Location
            </label>
            <input
              type="text"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Return Location
            </label>
            <input
              type="text"
              value={returnLocation}
              onChange={(e) => setReturnLocation(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
}

