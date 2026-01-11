# Route Registry

Authoritative catalog of application routes.

## Schema

Each route entry includes:
- `route`: string (URL path)
- `id`: string (canonical identifier)
- `surface`: "app" | "marketing" | "docs"
- `sidebarLabel`: string (label for sidebar navigation)
- `navOrder`: number (ordering in navigation)
- `status`: "active" | "planned" | "deprecated"

## App Routes

### /dashboard
- **route**: `/dashboard`
- **id**: `dashboard`
- **surface**: `app`
- **sidebarLabel**: `Dashboard`
- **navOrder**: 1
- **status**: `active`

### /vehicles
- **route**: `/vehicles`
- **id**: `vehicles`
- **surface**: `app`
- **sidebarLabel**: `Vehicles`
- **navOrder**: 2
- **status**: `active`
- **purpose**: Fleet management - view and manage vehicle inventory

### /rentals
- **route**: `/rentals`
- **id**: `rentals`
- **surface**: `app`
- **sidebarLabel**: `Rentals`
- **navOrder**: 3
- **status**: `active`
- **purpose**: Rental management - track active and completed rental bookings

### /invoices
- **route**: `/invoices`
- **id**: `invoices`
- **surface**: `app`
- **sidebarLabel**: `Invoices`
- **navOrder**: 4
- **status**: `active`
- **purpose**: Billing management - view and manage invoices with multi-currency support

### /damage-reports
- **route**: `/damage-reports`
- **id**: `damage-reports`
- **surface**: `app`
- **sidebarLabel**: `Damage Reports`
- **navOrder**: 5
- **status**: `active`
- **purpose**: Damage tracking - manage vehicle damage reports for handover and return inspections

### /audit-log
- **route**: `/audit-log`
- **id**: `audit-log`
- **surface**: `app`
- **sidebarLabel**: `Audit Log`
- **navOrder**: 6
- **status**: `active`
- **purpose**: System audit trail - view all system activity and change history

## Extension

New routes must be registered here before implementation. No ad-hoc routes allowed.

