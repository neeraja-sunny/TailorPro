import React from "react";
import { CalendarDays, ChevronLeft, ClipboardList, Package, Ruler, Save, Scissors, UserRound, Wallet } from "lucide-react";
import { FormGrid, InfoList, PageHero, PageStack, Panel } from "../ui.jsx";
import { money } from "../data.js";

export default function AddOrderPage({ setPage }) {
  return (
    <PageStack>
      <button className="back-button" onClick={() => setPage("orders")}>
        <ChevronLeft size={18} /> Back to Orders
      </button>

      <PageHero
        eyebrow="New work order"
        title="Create order"
        description="Capture client details, garment work, measurements, delivery date, payment, and tailor assignment."
        icon={Package}
        actions={<button className="primary-button" onClick={() => setPage("orders")}><Save size={16} /> Save Order</button>}
      />

      <div className="form-layout">
        <Panel title="Customer" icon={UserRound}>
          <FormGrid fields={["Customer Name *", "Phone Number *", "Email", "Reference Code"]} />
        </Panel>

        <Panel title="Garment Details" icon={Scissors}>
          <FormGrid fields={["Product Type *", "Fabric Type", "Design Style", "Assigned Tailor"]} />
        </Panel>

        <Panel title="Order Summary" icon={ClipboardList} className="summary-card">
          <InfoList
            rows={[
              ["Order ID", "Auto generated"],
              ["Status", "Draft"],
              ["Advance", `${money}0`],
              ["Balance", `${money}0`],
              ["Delivery", "Not set"]
            ]}
          />
        </Panel>

        <Panel title="Measurements" icon={Ruler} className="wide">
          <FormGrid fields={["Chest", "Waist", "Shoulder", "Sleeve", "Length", "Hip", "Neck", "Special Notes / Preferences"]} textarea />
        </Panel>

        <Panel title="Schedule" icon={CalendarDays}>
          <FormGrid fields={["Order Date *", "Trial Date", "Delivery Date *", "Priority"]} />
        </Panel>

        <Panel title="Payment" icon={Wallet}>
          <FormGrid fields={["Total Amount *", "Advance Paid", "Payment Method", "Balance Due"]} />
        </Panel>
      </div>

      <div className="form-actions">
        <button className="secondary-button" onClick={() => setPage("orders")}>Cancel</button>
        <button className="primary-button" onClick={() => setPage("orders")}><Save size={16} /> Save Order</button>
      </div>
    </PageStack>
  );
}
