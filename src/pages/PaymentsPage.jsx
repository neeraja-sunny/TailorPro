// PaymentsPage.jsx

import React from "react";
import { Send, Wallet } from "lucide-react";
import { paymentRows } from "../data.js";
import { Panel, PageStack, DataTable, PaymentSidebar, PageHero } from "../ui.jsx";

export default function PaymentsPage() {
  return (
    <PageStack>
      <PageHero
        eyebrow="Collections"
        title="Payments"
        description="Track collected payments, overdue balances, and customer settlements before delivery."
        icon={Wallet}
        actions={<button className="primary-button"><Send size={16} /> Send Reminders</button>}
      />

      <div className="dashboard-grid">
        <div>
          <Panel title="Payment records">
            <DataTable
              headers={["Customer", "Order", "Total", "Collected", "Balance", "Status", "Method"]}
              rows={paymentRows}
            />
          </Panel>
        </div>

        <PaymentSidebar />
      </div>
    </PageStack>
  );
}
