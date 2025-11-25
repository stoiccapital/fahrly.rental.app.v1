import { mockMaintenance } from "@/lib/mocks/maintenance.mock";
import { WartungenClient } from "./_components/WartungenClient";

export default function WartungenPage() {
  return (
    <div className="p-6">
      <WartungenClient initial={mockMaintenance} />
    </div>
  );
}

