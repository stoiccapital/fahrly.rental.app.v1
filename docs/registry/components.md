# Component Registry

Authoritative catalog of reusable UI components.

## Shell Components

### AppShell
- **Purpose**: Global application shell with sidebar, navbar, and content slot
- **Props**: `children: React.ReactNode`, `initialSidebarCollapsed?: boolean`
- **State**: Owns sidebar collapsed state (client UI state)
- **Variants**: None
- **Version**: 1.0.0

### Sidebar
- **Purpose**: Fixed left navigation sidebar
- **Props**: `collapsed: boolean`, `onToggleCollapsed: () => void`, `items: Array<{ key: string; label: string; href: string; icon?: React.ReactNode }>`
- **State**: Controlled (collapsed state owned by AppShell)
- **Variants**: None
- **Version**: 1.0.0

### Navbar
- **Purpose**: Fixed top navigation bar within content area
- **Props**: `title: string`, `onToggleTheme: () => void`, `theme: "light" | "dark"`
- **State**: None (controlled)
- **Variants**: None
- **Version**: 1.0.0

### NavItem
- **Purpose**: Navigation link item for sidebar
- **Props**: `href: string`, `label: string`, `icon?: React.ReactNode`, `active?: boolean`
- **State**: None (presentational)
- **Variants**: None
- **Version**: 1.0.0

## UI Components

### IconButton
- **Purpose**: Icon-only button control
- **Props**: `ariaLabel: string`, `onClick: () => void`, `pressed?: boolean`, `children: React.ReactNode`
- **State**: None (controlled)
- **Variants**: None
- **Version**: 1.0.0

### DropdownMenu
- **Purpose**: Accessible dropdown menu
- **Props**: `trigger: React.ReactNode`, `items: Array<{ label: string; onClick: () => void }>`
- **State**: Owns open/close state (transient UI)
- **Variants**: None
- **Version**: 1.0.0

### PageHeader
- **Purpose**: Page header with title, subtitle, and action buttons
- **Props**: `title: string`, `subtitle?: string`, `primaryActions?: React.ReactNode`, `secondaryActions?: React.ReactNode`
- **State**: None (presentational)
- **Variants**: None
- **Version**: 1.0.0

### DashboardView
- **Purpose**: Dashboard screen view
- **Props**: None (static view)
- **State**: None (presentational)
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component following App Surface skeleton (Page Header + Main Content)

### ItemsListView
- **Purpose**: Items list screen view
- **Props**: None (static view)
- **State**: Owns screen-level states (loading/empty/error/ready) as placeholders
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component following App Surface skeleton (Page Header + Main Content)

### VehiclesListView
- **Purpose**: Fleet management list view - displays vehicle inventory with status filtering
- **Props**: None (static view)
- **State**: Owns filter state (status filter dropdown)
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component with filtering via DropdownMenu

### RentalsListView
- **Purpose**: Rental bookings list view - displays all rentals with status filtering
- **Props**: None (static view)
- **State**: Owns filter state (status filter dropdown)
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component with filtering via DropdownMenu

### InvoicesListView
- **Purpose**: Billing invoices list view - displays invoices with currency filtering
- **Props**: None (static view)
- **State**: Owns filter state (currency filter dropdown)
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component with filtering via DropdownMenu

### DamageReportsListView
- **Purpose**: Damage reports list view - displays vehicle damage reports with type filtering
- **Props**: None (static view)
- **State**: Owns filter state (type filter dropdown)
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component with filtering via DropdownMenu

### AuditLogView
- **Purpose**: System audit log view - displays audit events with entity type filtering
- **Props**: None (static view)
- **State**: Owns filter state (entity type filter dropdown)
- **Variants**: None
- **Version**: 1.0.0
- **Note**: View layer component with filtering via DropdownMenu

## Layout Components

### Stack
- **Purpose**: Vertical spacing container
- **Props**: `children: React.ReactNode`, `gap: "sm" | "md" | "lg"`, `align?: "start" | "center" | "end" | "stretch"`
- **State**: None (presentational)
- **Variants**: gap (sm/md/lg), align (start/center/end/stretch)
- **Version**: 1.0.0
- **Status**: active

### Inline
- **Purpose**: Horizontal spacing container
- **Props**: `children: React.ReactNode`, `gap: "sm" | "md" | "lg"`, `align?: "start" | "center" | "end" | "stretch"`, `justify?: "start" | "center" | "end" | "between"`, `wrap?: boolean`
- **State**: None (presentational)
- **Variants**: gap (sm/md/lg), align (start/center/end/stretch), justify (start/center/end/between)
- **Version**: 1.0.0
- **Status**: active

### Card
- **Purpose**: Canonical panel surface for dashboards, previews, sections
- **Props**: `title?: string`, `description?: string`, `actions?: React.ReactNode`, `children?: React.ReactNode`
- **State**: None (presentational)
- **Variants**: None
- **Version**: 1.0.0
- **Status**: active

### Table
- **Purpose**: Accessible table component for displaying tabular data
- **Props**: `columns: Array<TableColumn<Row>>`, `rows: Array<Row>`, `getRowKey: (row: Row) => string`, `emptyLabel?: string`, `onRowClick?: (row: Row) => void`
- **State**: None (presentational)
- **Variants**: None
- **Version**: 1.0.0
- **Status**: active

## Extension

New components must be registered here before implementation. No ad-hoc components allowed.

