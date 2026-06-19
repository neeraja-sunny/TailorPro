import { AlertTriangle, Bell, ChevronLeft, ChevronRight, Edit3, MoreVertical, Send, Wallet } from "lucide-react";
import { enquiries, appointments, upcomingAppointments, money } from "./data.js";

export function PageHero({ eyebrow, title, description, icon: Icon, actions, media }) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        {eyebrow && <span className="page-eyebrow">{Icon && <Icon size={15} />}{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className="page-hero-side">
        {actions && <div className="page-actions">{actions}</div>}
        {media && <div className="page-media" style={{ backgroundImage: `url(${media})` }} aria-hidden="true" />}
      </div>
    </section>
  );
}

export function Panel({ title, icon: Icon, action, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      {(title || action) && (
        <div className="panel-head">
          <div className="panel-title">
            {Icon && <span className="small-icon"><Icon size={17} /></span>}
            <h2>{title}</h2>
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function MetricCard({ item }) {
  const [label, value, change, Icon, tone] = item;
  return (
    <section className={`metric-card ${tone}`}>
      <div className="metric-icon"><Icon size={24} /></div>
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{change}</span>
    </section>
  );
}

function Badge({ label }) {
  const key = String(label).toLowerCase().replaceAll(" ", "-").replaceAll("/", "");
  return <span className={`badge ${key}`}>{label}</span>;
}

export function DataTable({ headers, rows, actions = true }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {headers.map((head) => <th key={head}>{head}</th>)}
            {actions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")}>
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`}>{isBadgeCell(cell) ? <Badge label={cell} /> : cell}</td>
              ))}
              {actions && (
                <td className="actions">
                  <button title="Edit"><Edit3 size={15} /></button>
                  <button title="More actions"><MoreVertical size={16} /></button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function isBadgeCell(cell) {
  return [
    "Overdue", "Due Today", "In Progress", "Ready", "Delivered", "Past Due", "Upcoming",
    "Paid", "Partial", "Pending", "Draft", "Due", "Active", "Inactive", "Present", "On Leave"
  ].includes(cell);
}

export function Tabs({ tabs, active, setActive }) {
  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button key={tab} className={active === tab ? "selected" : ""} onClick={() => setActive(tab)}>{tab}</button>
      ))}
    </div>
  );
}

export function FormGrid({ fields, textarea }) {
  return (
    <div className="form-grid">
      {fields.map((field) => (
        <label className={textarea && field.includes("Special") ? "field full" : "field"} key={field}>
          {field}
          {textarea && field.includes("Special") ? (
            <textarea placeholder="Any specific preferences or requirements?" />
          ) : (
            <input placeholder={field.includes("*") ? "Required" : "Enter details"} />
          )}
        </label>
      ))}
    </div>
  );
}

export function PageStack({ children }) {
  return <div className="page-stack">{children}</div>;
}

export function InfoList({ rows }) {
  return (
    <div className="info-list">
      {rows.map(([left, right]) => (
        <p key={`${left}-${right}`}>
          <span>{left}</span>
          <strong>{right}</strong>
        </p>
      ))}
    </div>
  );
}

export function Donut({ label }) {
  return <div className="donut"><span>{label}</span></div>;
}

export function Pagination({ label }) {
  return (
    <div className="pagination">
      <span>{label}</span>
      <div>
        <button title="Previous page"><ChevronLeft size={15} /></button>
        <button className="active">1</button>
        <button>2</button>
        <button>3</button>
        <button title="Next page"><ChevronRight size={15} /></button>
      </div>
    </div>
  );
}

export function Toolbar({ left, right }) {
  return (
    <div className="toolbar">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

export function PaymentSidebar() {
  return (
    <div className="side-column">
      <Panel title="Upcoming Due Payments" icon={AlertTriangle}>
        <InfoList rows={[["Meera Nair", `${money}10,000 Tomorrow`], ["Neha Kapoor", `${money}5,000 3 Days Left`], ["Pooja Verma", `${money}1,000 2 Days Left`]]} />
      </Panel>
      <Panel title="Collect Before Delivery" icon={Bell}>
        <p className="panel-note">3 deliveries have pending payments.</p>
        <button className="primary-button fill"><Send size={16} /> Send Payment Reminders</button>
      </Panel>
      <Panel title="Payment Overview" icon={Wallet}>
        <Donut label={`${money}1,24,200`} />
        <InfoList rows={[["Collected", `${money}42,250 (34%)`], ["Pending", `${money}48,600 (39%)`], ["Overdue", `${money}33,350 (27%)`]]} />
      </Panel>
    </div>
  );
}

export function LineChartMock() {
  return (
    <div className="chart-mock">
      <svg viewBox="0 0 760 260" role="img">
        <polyline points="20,170 130,85 240,160 350,110 460,205 570,145 680,185 740,125" fill="none" stroke="#8b6d3f" strokeWidth="3" />
        <polyline points="20,205 130,145 240,198 350,160 460,220 570,180 680,210 740,170" fill="none" stroke="#c9bfae" strokeWidth="2" strokeDasharray="5 5" />
      </svg>
    </div>
  );
}

export function MessageList() {
  return (
    <div className="message-list">
      {enquiries.map(([initials, name, text, time, tone]) => (
        <article className="message-row" key={name}>
          <span className={`avatar ${tone}`}>{initials}</span>
          <div>
            <strong>{name}</strong>
            <p>{text}</p>
          </div>
          <time>{time}</time>
          <i />
        </article>
      ))}
    </div>
  );
}

export function AppointmentContent({ setPage = () => {} }) {
  return (
    <div className="appointment-detail">
      <h3 className="section-label">Today</h3>
      <div className="timeline">
        {appointments.map(([time, title, name]) => (
          <article className="timeline-item" key={title}>
            <time>{time}</time>
            <span />
            <div>
              <strong>{title}</strong>
              <p>{name}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="section-row">
        <h3 className="section-label">Upcoming</h3>
        <button onClick={() => setPage("appointments")}>See all</button>
      </div>
      <div className="upcoming-list">
        {upcomingAppointments.map(([time, title, name]) => (
          <article key={title}>
            <time>{time}</time>
            <div>
              <strong>{title}</strong>
              <p>{name}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
