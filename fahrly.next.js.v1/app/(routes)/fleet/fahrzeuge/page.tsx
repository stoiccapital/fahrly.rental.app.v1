import { mockVehicles } from "@/lib/mocks/fleet.mock";
import { FahrzeugeClient } from "./_components/FahrzeugeClient";

export default function FahrzeugePage() {
  return (
    <div className="p-6">
      <FahrzeugeClient initialVehicles={mockVehicles} />
    </div>
  );
}

