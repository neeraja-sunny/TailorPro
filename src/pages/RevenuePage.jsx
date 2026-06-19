import React from "react";
import { Download, LineChart } from "lucide-react";
import { money, revenueRows } from "../data.js";
import { Panel, PageStack, DataTable, InfoList, LineChartMock, PageHero } from "../ui.jsx";

export default function RevenuePage() {
  return (
    <PageStack>
      <PageHero
        eyebrow="Business pulse"
        title="Revenue"
        description="Follow monthly revenue, collection health, and payment momentum without noisy dashboards."
        icon={LineChart}
        actions={<button className="primary-button"><Download size={16} /> Export</button>}
      />

      <div className="split-grid">
        <Panel title="Revenue summary">
          <InfoList
            rows={[
              ["Monthly revenue", `${money}1,24,680`],
              ["Collected", `${money}88,150`],
              ["Pending", `${money}30,500`],
              ["Overdue", `${money}5,980`]
            ]}
          />
        </Panel>

        <Panel title="Revenue trend">
          <LineChartMock />
        </Panel>
      </div>

      <Panel title="Recent payments">
        <DataTable
          headers={["Order", "Customer", "Amount", "Status", "Date"]}
          rows={revenueRows}
        />
      </Panel>
    </PageStack>
  );
}
