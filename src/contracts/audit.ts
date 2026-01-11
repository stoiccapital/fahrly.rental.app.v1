// Audit domain contract
// Branded ID types for audit events

export type AuditEventId = string & { readonly __brand: "AuditEventId" };

export type EntityType =
  | "VEHICLE"
  | "RENTAL"
  | "INVOICE"
  | "DAMAGE_REPORT"
  | "CUSTOMER"
  | "USER"
  | "AUDIT";

export type AuditAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "VIEW"
  | "APPROVE"
  | "REJECT"
  | "EXPORT"
  | "IMPORT";

export type AuditEvent = {
  id: AuditEventId;
  action: AuditAction;
  actor: string; // User ID or system identifier
  entityType: EntityType;
  entityId: string;
  timestamp: string;
  summary: string;
  diff?: {
    before?: Partial<Record<string, unknown>>;
    after?: Partial<Record<string, unknown>>;
  };
  metadata?: Record<string, unknown>;
};

export type AuditEventRow = AuditEvent;

