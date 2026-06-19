// EnquiriesPage.jsx

import React from "react";
import { Inbox, MessageCircle } from "lucide-react";
import { enquiries } from "../data.js";
import { Panel, PageStack, PageHero } from "../ui.jsx";

export default function EnquiriesPage() {
  return (
    <PageStack>
      <PageHero
        eyebrow="Client enquiries"
        title="Conversation desk"
        description="Respond quickly to customer questions and convert promising enquiries into booked fittings."
        icon={Inbox}
        actions={<button className="primary-button"><MessageCircle size={16} /> Reply Now</button>}
      />

      <Panel>
        <div className="message-list">
          {enquiries.map(([initials, name, message, time, tone]) => (
            <div className="message-row" key={name}>
              <div className={`avatar ${tone}`}>{initials}</div>
              <div>
                <strong>{name}</strong>
                <p>{message}</p>
              </div>
              <time>{time}</time>
            </div>
          ))}
        </div>
      </Panel>
    </PageStack>
  );
}
