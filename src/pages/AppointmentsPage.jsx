// AppointmentsPage.jsx

import React from "react";
import { CalendarCheck, Plus } from "lucide-react";
import { appointments, upcomingAppointments } from "../data.js";
import { Panel, PageStack, PageHero } from "../ui.jsx";

export default function AppointmentsPage() {
  return (
    <PageStack>
      <PageHero
        eyebrow="Fitting schedule"
        title="Appointments"
        description="Track today's fittings, consultations, and measurement sessions with a clear client timeline."
        icon={CalendarCheck}
        actions={<button className="primary-button"><Plus size={16} /> Add Appointment</button>}
      />

      <div className="split-grid">
        <Panel title="Today">
          <div className="timeline">
            {appointments.map(([time, event, customer]) => (
              <div className="timeline-item" key={`${time}-${customer}`}>
                <time>{time}</time>
                <span />
                <div>
                  <strong>{event}</strong>
                  <p>{customer}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Upcoming">
          <div className="upcoming-list">
            {upcomingAppointments.map(([time, event, customer]) => (
              <article key={`${time}-${customer}`}>
                <time>{time}</time>
                <div>
                  <strong>{event}</strong>
                  <p>{customer}</p>
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </div>
    </PageStack>
  );
}
