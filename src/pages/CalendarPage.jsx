import React, { useState } from "react";
import { AlertTriangle, CalendarDays, ChevronLeft, ChevronRight, ClipboardList, Package, Plus, Scissors, UserRound } from "lucide-react";
import { PageStack, Panel, PageHero } from "../ui.jsx";

export default function CalendarPage({ setPage }) {
  const [view, setView] = useState("Week");
  const [selectedSlot, setSelectedSlot] = useState("10 AM");
  const week = ["Mon May 19", "Tue May 20", "Wed May 21", "Thu May 22", "Fri May 23", "Sat May 24", "Sun May 25"];
  const times = ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM", "6 PM", "7 PM"];

  return (
    <PageStack>
      <PageHero
        eyebrow="Smart calendar"
        title="Week planner"
        description="See deliveries, fittings, measurements, and stitching checks by hour."
        icon={CalendarDays}
        actions={<button className="primary-button" onClick={() => setPage("addOrder")}><Plus size={16} /> Add Order</button>}
      />

      <div className="calendar-toolbar">
        <div className="calendar-title">
          <h2>May 19 - May 25, 2025</h2>
          <p>Click any slot to update the side summary.</p>
        </div>

        <div className="calendar-controls">
          <button className="secondary-button" onClick={() => setSelectedSlot("10 AM")}>Today</button>
          <button className="icon-btn" title="Previous week"><ChevronLeft size={16} /></button>
          <button className="icon-btn" title="Next week"><ChevronRight size={16} /></button>
          {["Week", "Day"].map((item) => (
            <button key={item} className={view === item ? "active-view" : "date-range-btn"} onClick={() => setView(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="calendar-metrics">
        {[
          ["Deliveries", "28", Package, "green"],
          ["Trials", "16", UserRound, "purple"],
          ["Measurements", "9", ClipboardList, "blue"],
          ["Stitching Checks", "14", Scissors, "orange"],
          ["Overdue", "6", AlertTriangle, "red"]
        ].map(([label, value, Icon, color]) => (
          <div className="calendar-stat" key={label}>
            <div className={`stat-icon ${color}`}><Icon size={24} /></div>
            <div>
              <h3>{value}</h3>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="smart-calendar-layout">
        <div className="calendar-left">
          <Panel className="calendar-board">
            <div className="week-header">
              <div></div>
              {week.map((day) => (
                <div className="day-header" key={day}>
                  <span>{day.split(" ")[0]}</span>
                  <strong>{day.split(" ").slice(1).join(" ")}</strong>
                </div>
              ))}
            </div>

            <div className={`calendar-grid-modern ${view.toLowerCase()}-view`}>
              {times.map((time) => (
                <React.Fragment key={time}>
                  <div className="time-cell">{time}</div>
                  {week.map((day, index) => (
                    <button
                      type="button"
                      className={`calendar-cell ${selectedSlot === time && index === 2 ? "selected" : ""}`}
                      key={`${time}-${day}`}
                      onClick={() => setSelectedSlot(time)}
                    >
                      <span className="delivery-count">{time === "10 AM" && index === 2 ? 4 : 2}</span>
                    </button>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </Panel>
        </div>

        <div className="calendar-right">
          <Panel title={`${selectedSlot} - Wed, May 21`}>
            <div className="slot-summary">
              <div><h4>4</h4><span>Deliveries</span></div>
              <div><h4>2</h4><span>Trials</span></div>
              <div><h4>1</h4><span>Measurements</span></div>
              <div><h4>0</h4><span>Checks</span></div>
            </div>
          </Panel>

          <Panel title="4 Delivery Orders">
            <div className="delivery-list">
              {["Riya Sharma", "Karan Singh", "Meera Nair", "Pooja Verma"].map((customer) => (
                <button className="delivery-card" key={customer} onClick={() => setPage("orders")}>
                  <div className="avatar">{customer.charAt(0)}</div>
                  <div>
                    <strong>{customer}</strong>
                    <p>Ready for pickup</p>
                  </div>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Quick Actions">
            <div className="quick-actions">
              <button onClick={() => setPage("addOrder")}><Package size={16} /> Add Order</button>
              <button onClick={() => setPage("appointments")}><CalendarDays size={16} /> Add Reminder</button>
            </div>
          </Panel>
        </div>
      </div>
    </PageStack>
  );
}
