// DashboardPage.jsx

import React, { useState } from "react";
import { CalendarCheck, CalendarDays, ChevronLeft, ChevronRight, Plus, ShoppingBag, Sparkles } from "lucide-react";
import tailoringBg from "../tailoring_background.png";
import { Panel, MetricCard, Tabs, DataTable } from "../ui.jsx";
import { metricData, enquiries, appointments, upcomingAppointments, dueOrders, totalOrders } from "../data.js";

export default function DashboardPage({ setPage }) {
  return (
    <>
      <WelcomeBanner setPage={setPage} />
      <div className="metrics-grid">{metricData.map((item) => <MetricCard key={item[0]} item={item} />)}</div>
      <div className="dashboard-grid">
        <EnquiryAppointmentCard setPage={setPage} />
        <div className="side-column">
          <ProfilePanel setPage={setPage} />
          <CalendarWidget setPage={setPage} />
        </div>
      </div>
      <OrdersPanel setPage={setPage} />
    </>
  );
}

function WelcomeBanner({ setPage }) {
  return (
    <div className="welcome-banner" style={{ backgroundImage: `url(${tailoringBg})` }}>
      <div className="welcome-overlay"></div>
      <div className="welcome-content">
        <span className="welcome-eyebrow"><Sparkles size={14} /> Private atelier workspace</span>
        <h2>Welcome back, Test User</h2>
        <p>Your studio has 3 client fittings scheduled and 5 orders due today. Let's make it a perfect stitching day!</p>
        <div className="welcome-actions">
          <button className="primary-button" onClick={() => setPage("addOrder")}><Plus size={16} /> New Order</button>
          <button className="secondary-button" onClick={() => setPage("calendar")}><CalendarDays size={16} /> View Calendar</button>
        </div>
      </div>
    </div>
  );
}

function EnquiryAppointmentCard({ setPage }) {
  const [active, setActive] = useState("Enquiry");
  return (
    <Panel 
      title="Enquiries & Appointments" 
      icon={CalendarCheck} 
      action={
        <button 
          className="ghost-button" 
          onClick={() => setPage(active === "Enquiry" ? "enquiries" : "appointments")}
        >
          View All
        </button>
      } 
      className="combined-panel"
    >
      <Tabs tabs={["Enquiry", "Appointment"]} active={active} setActive={setActive} />
      {active === "Enquiry" ? <MessageList /> : <AppointmentContent setPage={setPage} />}
    </Panel>
  );
}

function MessageList() {
  return <div className="message-list">{enquiries.map(([initials, name, text, time, tone]) => <article className="message-row" key={name}><span className={`avatar ${tone}`}>{initials}</span><div><strong>{name}</strong><p>{text}</p></div><time>{time}</time><i /></article>)}</div>;
}

function AppointmentContent({ setPage }) {
  return (
    <div className="appointment-detail">
      <h3 className="section-label">Today</h3>
      <div className="timeline">{appointments.map(([time, title, name]) => <article className="timeline-item" key={title}><time>{time}</time><span /><div><strong>{title}</strong><p>{name}</p></div></article>)}</div>
      <div className="section-row">
        <h3 className="section-label">Upcoming</h3>
        <button onClick={() => setPage("appointments")}>See all</button>
      </div>
      <div className="upcoming-list">{upcomingAppointments.map(([time, title, name]) => <article key={title}><time>{time}</time><div><strong>{title}</strong><p>{name}</p></div></article>)}</div>
    </div>
  );
}

function ProfilePanel({ setPage }) {
  return <Panel title="My Profile"><div className="profile-card"><span className="portrait">TU</span><div><strong>Good morning, Test User</strong><p>You have 3 new tasks today.</p><button onClick={() => setPage("settings")}>View Profile {"\u2192"}</button></div></div></Panel>;
}

function CalendarWidget({ setPage }) {
  const [currentDateState, setCurrentDateState] = useState(new Date(2025, 4, 22)); // May 22, 2025
  const [selectedDay, setSelectedDay] = useState(22);

  const appointmentsByDay = {
    13: ["10:00 AM  Blouse Fitting", "03:00 PM  Suit Alteration"],
    14: ["11:30 AM  Lehenga Measurement"],
    17: ["01:00 PM  Kurti Stitching Trial"],
    21: ["04:00 PM  Fitting Consultation"],
    22: ["10:00 AM  Blouse Fitting", "12:00 PM  Lehenga Measurement", "02:00 PM  Design Consultation"],
    23: ["11:00 AM  Formal Suit Trial", "03:30 PM  Salwar Suit Alteration"],
  };

  const activeEvents = appointmentsByDay[selectedDay] || ["10:00 AM  Consultation Fitting"];

  return (
    <Panel title="Calendar">
      <MiniCalendar 
        currentDateState={currentDateState} 
        setCurrentDateState={setCurrentDateState} 
        selectedDay={selectedDay} 
        setSelectedDay={setSelectedDay} 
      />
      <div className="calendar-events">
        {activeEvents.map((event) => (
          <p key={event}><i />{event}</p>
        ))}
      </div>
      <button className="calendar-link" onClick={() => setPage("calendar")}>View Full Calendar</button>
    </Panel>
  );
}

function MiniCalendar({ currentDateState, setCurrentDateState, selectedDay, setSelectedDay }) {
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const handlePrevMonth = () => {
    setCurrentDateState(new Date(currentDateState.getFullYear(), currentDateState.getMonth() - 1, 1));
  };
  
  const handleNextMonth = () => {
    setCurrentDateState(new Date(currentDateState.getFullYear(), currentDateState.getMonth() + 1, 1));
  };

  const year = currentDateState.getFullYear();
  const month = currentDateState.getMonth(); // 0-indexed
  
  const tempDay = new Date(year, month, 1).getDay();
  const firstDayIndex = tempDay === 0 ? 6 : tempDay - 1; 
  
  const totalDays = new Date(year, month + 1, 0).getDate();
  const prevTotalDays = new Date(year, month, 0).getDate();

  const dayCells = [];
  
  // Prev month padding
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    dayCells.push({ day: prevTotalDays - i, state: "muted", isCurrentMonth: false });
  }
  
  // Current month days
  for (let i = 1; i <= totalDays; i++) {
    let state = "";
    if (i === selectedDay && month === 4 && year === 2025) {
      state = "active";
    } else if ([13, 14, 17, 21, 23].includes(i) && month === 4 && year === 2025) {
      state = "dot";
    }
    dayCells.push({ day: i, state, isCurrentMonth: true });
  }
  
  // Next month padding
  const remainingCells = 42 - dayCells.length;
  for (let i = 1; i <= remainingCells; i++) {
    dayCells.push({ day: i, state: "muted", isCurrentMonth: false });
  }

  return (
    <>
      <div className="calendar-header">
        <strong>{monthNames[month]} {year}</strong>
        <span>
          <ChevronLeft size={16} onClick={handlePrevMonth} style={{ cursor: "pointer" }} />
          <ChevronRight size={16} onClick={handleNextMonth} style={{ cursor: "pointer" }} />
        </span>
      </div>
      <div className="calendar-grid calendar-weekdays">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <b key={day}>{day}</b>)}
      </div>
      <div className="calendar-grid">
        {dayCells.map((cell, index) => (
          <span 
            className={`${cell.state || ""} ${!cell.isCurrentMonth ? "muted" : ""}`} 
            key={`${cell.day}-${index}`}
            style={{ cursor: cell.isCurrentMonth ? "pointer" : "default" }}
            onClick={() => cell.isCurrentMonth && setSelectedDay(cell.day)}
          >
            {cell.day}
          </span>
        ))}
      </div>
    </>
  );
}

function OrdersPanel({ setPage }) {
  const [active, setActive] = useState("Due Orders");
  const isDue = active === "Due Orders";
  return (
    <Panel title="Orders" icon={ShoppingBag} action={<button className="ghost-button" onClick={() => setPage("orders")}>View All</button>} className="orders-panel">
      <Tabs tabs={["Due Orders", "Total Orders"]} active={active} setActive={setActive} />
      <div className="order-summary"><Summary label={isDue ? "Needs attention" : "Current pipeline"} value={isDue ? "5 Orders" : "5 Orders"} /><Summary label="Next delivery" value={isDue ? "May 18, 2025" : "May 25, 2025"} /><Summary label="Priority status" value={isDue ? "Overdue" : "Ready / In Progress"} /></div>
      <DataTable headers={isDue ? ["Order ID", "Customer Name", "Product", "Delivery Date", "Due Days", "Status"] : ["Order ID", "Customer Name", "Product", "Order Date", "Delivery Date", "Status"]} rows={isDue ? dueOrders : totalOrders} actions={false} />
    </Panel>
  );
}

function Summary({ label, value }) {
  return <article><span>{label}</span><strong>{value}</strong></article>;
}


