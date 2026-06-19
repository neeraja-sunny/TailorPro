// StaffPage.jsx

import React from "react";
import { UserPlus, Users } from "lucide-react";
import { staff } from "../data.js";
import { Panel, PageStack, DataTable, PageHero } from "../ui.jsx";

export default function StaffPage() {
  return (
    <PageStack>
      <PageHero
        eyebrow="Atelier team"
        title="Staff management"
        description="Review team duties, attendance, salary balances, and shift coverage in one quiet view."
        icon={Users}
        actions={<button className="primary-button"><UserPlus size={16} /> Add Staff</button>}
      />

      <Panel title="Team roster">
        <DataTable
          headers={["Name", "Role", "Phone", "Shift", "Status", "Attendance", "Salary", "Paid", "Balance"]}
          rows={staff}
        />
      </Panel>
    </PageStack>
  );
}
