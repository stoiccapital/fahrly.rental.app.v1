import { mockEmployees } from "@/lib/mocks/hr.mock";
import { PersonalClient } from "./_components/PersonalClient";

export default function PersonalPage() {
  return (
    <div className="p-6">
      <PersonalClient initialEmployees={mockEmployees} />
    </div>
  );
}

