"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useDamageStore } from "@/state/damage.store";
import { useFleetStore } from "@/state/fleet.store";
import { useRentalsStore } from "@/state/rentals.store";
import { useAuditStore } from "@/state/audit.store";
import type { DamageReportType, DamageChecklistItem, DamageZone, DamageSeverity } from "@/contracts/damage";
import type { VehicleId } from "@/contracts/fleet";
import type { RentalId } from "@/contracts/rentals";

export interface CreateDamageReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateDamageReportModal({ open, onOpenChange }: CreateDamageReportModalProps) {
  const { create } = useDamageStore();
  const { vehicles } = useFleetStore();
  const { rentals } = useRentalsStore();
  const { append } = useAuditStore();

  const [vehicleId, setVehicleId] = useState<VehicleId | "">("");
  const [rentalId, setRentalId] = useState<RentalId | "">("");
  const [type, setType] = useState<DamageReportType>("HANDOVER");
  const [checklistOk, setChecklistOk] = useState(true);
  const [damageZone, setDamageZone] = useState<DamageZone>("FRONT_BUMPER");
  const [damageDescription, setDamageDescription] = useState("");
  const [damageSeverity, setDamageSeverity] = useState<DamageSeverity>("MINOR");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!vehicleId) newErrors.vehicleId = "Vehicle is required";
    if (!rentalId) newErrors.rentalId = "Rental is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const checklist: DamageChecklistItem[] = [];
    if (!checklistOk && damageDescription.trim()) {
      checklist.push({
        zone: damageZone,
        description: damageDescription.trim(),
        severity: damageSeverity,
      });
    }

    const report = create({
      type,
      vehicleId: vehicleId as VehicleId,
      rentalId: rentalId as RentalId,
      checklist,
      notes: notes.trim() || undefined,
      attachments: [],
      reportedBy: "local",
      reportedAt: new Date().toISOString(),
    });

    append({
      action: "CREATE",
      entityType: "DAMAGE_REPORT",
      entityId: report.id,
      summary: `Created ${type.toLowerCase()} damage report for vehicle ${vehicleId}`,
      actor: "local",
      diff: {
        after: {
          type: report.type,
          vehicleId: report.vehicleId,
          rentalId: report.rentalId,
        },
      },
    });

    // Reset form
    setVehicleId("");
    setRentalId("");
    setType("HANDOVER");
    setChecklistOk(true);
    setDamageZone("FRONT_BUMPER");
    setDamageDescription("");
    setDamageSeverity("MINOR");
    setNotes("");
    setErrors({});
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="New Damage Report"
      description="Create a new damage report"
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
            form="create-damage-form"
            className="px-4 py-2 text-sm font-medium bg-[var(--surface-default)] border border-[var(--border-default)] rounded text-[var(--text-primary)] hover:bg-[var(--surface-alt)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            Create
          </button>
        </>
      }
    >
      <form id="create-damage-form" onSubmit={handleSubmit} className="space-y-4">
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
            Rental *
          </label>
          <select
            value={rentalId}
            onChange={(e) => setRentalId(e.target.value as RentalId)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <option value="">Select a rental</option>
            {rentals.map((r) => (
              <option key={r.id} value={r.id}>
                {r.id} - {r.customerId}
              </option>
            ))}
          </select>
          {errors.rentalId && (
            <p className="mt-1 text-sm text-red-600">{errors.rentalId}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as DamageReportType)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <option value="HANDOVER">Handover</option>
            <option value="RETURN">Return</option>
          </select>
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={checklistOk}
              onChange={(e) => setChecklistOk(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-[var(--text-primary)]">Checklist OK (no damage)</span>
          </label>
        </div>

        {!checklistOk && (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                  Damage Zone
                </label>
                <select
                  value={damageZone}
                  onChange={(e) => setDamageZone(e.target.value as DamageZone)}
                  className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                >
                  <option value="FRONT_BUMPER">Front Bumper</option>
                  <option value="REAR_BUMPER">Rear Bumper</option>
                  <option value="FRONT_LEFT">Front Left</option>
                  <option value="FRONT_RIGHT">Front Right</option>
                  <option value="REAR_LEFT">Rear Left</option>
                  <option value="REAR_RIGHT">Rear Right</option>
                  <option value="ROOF">Roof</option>
                  <option value="WINDSHIELD">Windshield</option>
                  <option value="INTERIOR">Interior</option>
                  <option value="TIRES">Tires</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                  Severity
                </label>
                <select
                  value={damageSeverity}
                  onChange={(e) => setDamageSeverity(e.target.value as DamageSeverity)}
                  className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                >
                  <option value="MINOR">Minor</option>
                  <option value="MODERATE">Moderate</option>
                  <option value="MAJOR">Major</option>
                  <option value="TOTAL">Total</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                Description
              </label>
              <textarea
                value={damageDescription}
                onChange={(e) => setDamageDescription(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                rows={3}
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 border border-[var(--border-default)] rounded bg-[var(--surface-default)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            rows={3}
          />
        </div>
      </form>
    </Modal>
  );
}

