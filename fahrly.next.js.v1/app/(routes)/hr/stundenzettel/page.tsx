import { mockEmployees } from "@/lib/mocks/hr.mock";
import { mockTimeEntries } from "@/lib/mocks/timeEntries.mock";
import { TimeTrackerClient } from "./_components/TimeTrackerClient";

export default function StundenzettelPage() {
  return (
    <div className="p-6">
      <TimeTrackerClient
        employees={mockEmployees}
        initialEntries={mockTimeEntries}
      />
    </div>
  );
}

