// CustomersPage.jsx

import React from "react";
import { Plus, Users } from "lucide-react";
import { customers } from "../data.js";
import { Panel, PageStack, DataTable, PageHero } from "../ui.jsx";

export default function CustomersPage({ setPage }) {
  return (
    <PageStack>
      <PageHero
        eyebrow="Client book"
        title="Customer directory"
        description="Browse customer profiles, order history, contact details, and visit status without leaving the flow."
        icon={Users}
        actions={<button className="primary-button" onClick={() => setPage("addCustomer")}><Plus size={16} /> Add Customer</button>}
      />

      <Panel title="Customers">
        <DataTable
          headers={["Name", "Phone", "Email", "Orders", "Spent", "Last Visit", "Status"]}
          rows={customers}
          actions={false}
        />
      </Panel>
    </PageStack>
  );
}
