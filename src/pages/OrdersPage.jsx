import React, { useMemo, useState } from "react";
import { Plus, ShoppingBag } from "lucide-react";
import { allOrders, dueOrders } from "../data.js";
import { Panel, PageStack, DataTable, Toolbar, Pagination, PageHero } from "../ui.jsx";

export default function OrdersPage({ setPage }) {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Paid", "Partial", "Upcoming", "Overdue"];

  const filteredOrders = useMemo(() => {
    if (activeTab === "All") return allOrders;
    if (activeTab === "Overdue") return allOrders.filter((row) => row.includes("Past Due"));
    return allOrders.filter((row) => row.includes(activeTab));
  }, [activeTab]);

  return (
    <PageStack>
      <PageHero
        eyebrow="Orders command"
        title="Order studio"
        description="Prioritize fittings, delivery dates, payments, and tailoring ownership from one calm workspace."
        icon={ShoppingBag}
        actions={<button className="primary-button" onClick={() => setPage("addOrder")}><Plus size={16} /> New Order</button>}
      />

      <Toolbar
        left={
          <div className="segmented">
            {tabs.map((tab) => (
              <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
                {tab}
              </button>
            ))}
          </div>
        }
        right={<button className="secondary-button" onClick={() => setPage("customers")}>Customer Directory</button>}
      />

      <div className="split-grid">
        <Panel title="Order status summary">
          <div className="order-summary">
            <article>
              <span>Total orders</span>
              <strong>{allOrders.length}</strong>
            </article>
            <article>
              <span>Due orders</span>
              <strong>{dueOrders.length}</strong>
            </article>
            <article>
              <span>Pending collections</span>
              <strong>4</strong>
            </article>
          </div>
        </Panel>

        <Panel title="Action guide">
          <p className="panel-note">Use the table below to update order status, confirm payments, and assign customers to tailors.</p>
        </Panel>
      </div>

      <Panel title={`${activeTab} orders`}>
        <DataTable
          headers={["Order", "Customer", "Item", "Booked", "Delivery", "Amount", "Status", "Payment", "Tailor"]}
          rows={filteredOrders}
        />
      </Panel>

      <Pagination label={`Showing 1-${filteredOrders.length} of ${filteredOrders.length} orders`} />
    </PageStack>
  );
}
