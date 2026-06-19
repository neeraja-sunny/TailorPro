// AddCustomerPage.jsx

import React from "react";
import { ChevronLeft, Phone, UserRound, Camera, MapPin, Heart, ClipboardList } from "lucide-react";
import { PageStack, Panel, FormGrid, InfoList } from "../ui.jsx";
import { money } from "../data.js";

export default function AddCustomerPage({ setPage }) {
  return (
    <PageStack>
      <button className="back-button" onClick={() => setPage("customers")}>
        <ChevronLeft size={18} /> Back to Customers
      </button>

      <div className="form-layout">
        <Panel title="Personal Information" icon={UserRound}>
          <FormGrid fields={["Full Name *", "Date of Birth", "Gender", "Occupation"]} />
        </Panel>

        <Panel title="Contact Information" icon={Phone}>
          <FormGrid fields={["Phone Number *", "Email Address", "Alternate Phone"]} />
        </Panel>

        <Panel title="Customer Summary" icon={Camera} className="summary-card">
          <div className="photo-drop">
            <Camera size={28} />
            <strong>Add Photo</strong>
            <span>JPG, PNG up to 2MB</span>
          </div>
          <InfoList
            rows={[
              ["Customer ID", "Auto generated"],
              ["Total Orders", "0"],
              ["Total Spent", `${money}0`],
              ["Last Order", "-"],
              ["Status", "Active"]
            ]}
          />
        </Panel>

        <Panel title="Address" icon={MapPin} className="wide">
          <FormGrid fields={["Address Line 1 *", "Address Line 2", "City *", "State *", "Pincode *"]} />
        </Panel>

        <Panel title="Customer Preferences" icon={Heart}>
          <FormGrid fields={["Preferred Contact Method", "Preferred Communication", "Special Notes / Preferences"]} textarea />
        </Panel>

        <Panel title="Additional Notes" icon={ClipboardList}>
          <label className="field full">
            Notes
            <textarea placeholder="Add any additional notes..." />
          </label>
        </Panel>
      </div>

      <div className="form-actions">
        <button className="secondary-button" onClick={() => setPage("customers")}>Cancel</button>
        <button className="primary-button" onClick={() => setPage("customers")}>Save Customer</button>
      </div>
    </PageStack>
  );
}
