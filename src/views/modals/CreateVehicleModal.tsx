"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useFleetStore } from "@/state/fleet.store";
import { useAuditStore } from "@/state/audit.store";
import type { VehicleStatus, VehicleType, Money } from "@/contracts/fleet";

export interface CreateVehicleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateVehicleModal({ open, onOpenChange }: CreateVehicleModalProps) {
  const { create } = useFleetStore();
  const { append } = useAuditStore();

  const [licensePlate, setLicensePlate] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [type, setType] = useState<VehicleType>("SEDAN");
  const [status, setStatus] = useState<VehicleStatus>("AVAILABLE");
  const [mileage, setMileage] = useState(0);
  const [dailyRateAmount, setDailyRateAmount] = useState("");
  const [dailyRateCurrency, setDailyRateCurrency] = useState<Money["currency"]>("EUR");
  const [location, setLocation] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!licensePlate.trim()) newErrors.licensePlate = "License plate is required";
    if (!make.trim()) newErrors.make = "Make is required";
    if (!model.trim()) newErrors.model = "Model is required";
    if (!dailyRateAmount || parseFloat(dailyRateAmount) <= 0) {
      newErrors.dailyRate = "Daily rate must be greater than 0";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const dailyRate: Money = {
      amount: parseFloat(dailyRateAmount),
      currency: dailyRateCurrency,
    };

    const vehicle = create({
      licensePlate: licensePlate.trim(),
      make: make.trim(),
      model: model.trim(),
      year,
      type,
      status,
      mileage,
      dailyRate,
      location: location.trim() || "Unknown",
    });

    append({
      action: "CREATE",
      entityType: "VEHICLE",
      entityId: vehicle.id,
      summary: `Created vehicle ${licensePlate} (${make} ${model})`,
      actor: "local",
      diff: {
        after: {
          licensePlate: vehicle.licensePlate,
          make: vehicle.make,
          model: vehicle.model,
          status: vehicle.status,
        },
      },
    });

    // Reset form
    setLicensePlate("");
    setMake("");
    setModel("");
    setYear(new Date().getFullYear());
    setType("SEDAN");
    setStatus("AVAILABLE");
    setMileage(0);
    setDailyRateAmount("");
    setDailyRateCurrency("EUR");
    setLocation("");
    setErrors({});
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Add Vehicle"
      description="Create a new vehicle in the fleet"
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
            form="create-vehicle-form"
            className="px-4 py-2 text-sm font-medium bg-[var(--surface-default)] border border-[var(--border-default)] rounded text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            Create
          </button>
        </>
      }
    >
      <form id="create-vehicle-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            License Plate *
          </label>
          <input
            type="text"
            value={licensePlate}
            onChange={(e) => setLicensePlate(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          />
          {errors.licensePlate && (
            <p className="mt-1 text-sm text-red-600">{errors.licensePlate}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Make *
            </label>
            <input
              type="text"
              value={make}
              onChange={(e) => setMake(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
            {errors.make && (
              <p className="mt-1 text-sm text-red-600">{errors.make}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Model *
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
            {errors.model && (
              <p className="mt-1 text-sm text-red-600">{errors.model}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Year
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value) || new Date().getFullYear())}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as VehicleType)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="SEDAN">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="VAN">Van</option>
              <option value="TRUCK">Truck</option>
              <option value="LUXURY">Luxury</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as VehicleStatus)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <option value="AVAILABLE">Available</option>
            <option value="RENTED">Rented</option>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="DAMAGED">Damaged</option>
            <option value="RETIRED">Retired</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Mileage
            </label>
            <input
              type="number"
              value={mileage}
              onChange={(e) => setMileage(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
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
      </form>
    </Modal>
  );
}

