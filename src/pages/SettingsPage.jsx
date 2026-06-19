// SettingsPage.jsx

import React from "react";
import { Bell, Home, Save, ShieldCheck, Settings } from "lucide-react";
import { Panel, PageStack, FormGrid, InfoList, PageHero } from "../ui.jsx";

export default function SettingsPage() {
  return (
    <PageStack>
      <PageHero
        eyebrow="Workspace control"
        title="Settings"
        description="Tune your boutique profile, alerts, team security, and daily operating preferences."
        icon={Settings}
        actions={<button className="primary-button"><Save size={16} /> Save Changes</button>}
      />

      <div className="settings-grid">
        <Panel title="Boutique Profile" icon={Home}>
          <FormGrid fields={["Boutique Name", "Owner Name", "Phone", "Email", "Address"]} />
        </Panel>
        <Panel title="Notification Preferences" icon={Bell}>
          <InfoList rows={[
            ["WhatsApp Reminders", "Enabled"],
            ["Payment Alerts", "Enabled"],
            ["Overdue Orders", "Enabled"],
            ["Daily Summary", "8:00 AM"]
          ]} />
        </Panel>
        <Panel title="Security" icon={ShieldCheck}>
          <InfoList rows={[
            ["Password", "Updated recently"],
            ["Two-step verification", "Ready"],
            ["Team access", "5 members"]
          ]} />
        </Panel>
      </div>
    </PageStack>
  );
}
