import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertTriangle,
  Bell,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  Edit3,
  FileQuestion,
  Filter,
  Gift,
  HelpCircle,
  Home,
  Inbox,
  IndianRupee,
  LayoutDashboard,
  LineChart,
  Lock,
  LogOut,
  Mail,
  MoreVertical,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Timer,
  UserPlus,
  UserRound,
  Users,
  Wallet,
  Scissors,
  CheckCircle2,
  Hourglass,
  ClipboardList,
  MapPin,
  Camera,
  Heart,
  MessageCircle,
  Send,
  Play,
  X
} from "lucide-react";
import "./styles.css";
import tailoringBg from "./tailoring_background.png";
import PageRouter from "./router/PageRouter";

const money = "\u20B9";

const navItems = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["orders", "Orders", ShoppingBag],
  ["customers", "Customers", Users],
  ["enquiries", "Enquiries", Inbox],
  ["appointments", "Appointments", CalendarCheck],
  ["calendar", "Calendar", CalendarDays],
  ["staffs", "Staffs", UserRound],
  ["payments", "Payments", Wallet],
  ["reports", "Reports", LineChart],
  ["faqs", "FAQs / Help", HelpCircle],
  ["settings", "Settings", Settings]
];

const metricData = [
  ["Total Orders", "124", "+ 12% from last month", ShoppingBag, "violet"],
  ["Total Revenue", `${money}1,24,680`, "+ 18% from last month", IndianRupee, "sand"],
  ["Total Customers", "86", "+ 8% from last month", Users, "sage"],
  ["Pending Orders", "21", "+ 5% from last month", Hourglass, "amber"],
  ["Delivered Orders", "78", "+ 15% from last month", CheckCircle2, "blue"],
  ["Ready Orders", "14", "+ 10% from last month", Gift, "sage"],
  ["Overdue Orders", "7", "+ 16% from last month", AlertTriangle, "rust"]
];

const enquiries = [
  ["PS", "Priya Sharma", "I need a designer blouse for my saree. Please share some options.", "10:30 AM", "rose"],
  ["AR", "Anjali Reddy", "Do you customize bridal lehengas? I need details.", "09:15 AM", "lavender"],
  ["NK", "Neha Kapoor", "Looking for a simple kurti stitching. Please let me know the price.", "Yesterday", "sage"],
  ["RS", "Rohit Shetty", "Need alterations for my formal suit. How soon can it be done?", "Yesterday", "mint"],
  ["VD", "Vandana Desai", "Interested in party wear dress stitching.", "20 May, 2025", "sand"]
];

const appointments = [
  ["10:00 AM", "Blouse Fitting", "Priya Sharma"],
  ["11:30 AM", "Lehenga Measurement", "Anjali Reddy"],
  ["02:00 PM", "Suit Alteration", "Rohit Shetty"],
  ["04:30 PM", "Kurti Trial", "Neha Kapoor"]
];

const upcomingAppointments = [
  ["Tomorrow, 10:00 AM", "Designer Consultation", "Meera Joshi"],
  ["Tomorrow, 12:00 PM", "Kids Wear Measurement", "Sneha Iyer"]
];

const dueOrders = [
  ["#ORD1254", "Priya Sharma", "Designer Blouse", "May 18, 2025", "-4 days", "Overdue"],
  ["#ORD1255", "Anjali Reddy", "Bridal Lehenga", "May 19, 2025", "-3 days", "Overdue"],
  ["#ORD1256", "Neha Kapoor", "Party Wear Kurti", "May 20, 2025", "-2 days", "Overdue"],
  ["#ORD1257", "Rohit Shetty", "Formal Suit", "May 21, 2025", "-1 day", "Overdue"],
  ["#ORD1258", "Meera Joshi", "Saree Blouse", "May 22, 2025", "0 days", "Due Today"]
];

const totalOrders = [
  ["#ORD1259", "Kavya Nair", "Anarkali Suit", "May 22, 2025", "May 28, 2025", "In Progress"],
  ["#ORD1260", "Sneha Iyer", "Lehenga", "May 22, 2025", "May 29, 2025", "In Progress"],
  ["#ORD1261", "Aisha Khan", "Designer Blouse", "May 21, 2025", "May 27, 2025", "Ready"],
  ["#ORD1262", "Divya Patel", "Kurti Set", "May 21, 2025", "May 26, 2025", "Ready"],
  ["#ORD1263", "Sakshi Gupta", "Gown", "May 20, 2025", "May 25, 2025", "Delivered"]
];

const allOrders = [
  ["T-068727-608", "Priya Sharma", "Designer Blouse", "May 18, 2025", "May 25, 2025", `${money}1,450`, "Past Due", "Paid", "Rohit Sharma"],
  ["T-068727-609", "Anjali Reddy", "Bridal Lehenga", "May 19, 2025", "May 29, 2025", `${money}8,950`, "Upcoming", "Partial", "Meera Joshi"],
  ["T-068727-610", "Neha Kapoor", "Party Wear Kurti", "May 20, 2025", "May 30, 2025", `${money}2,100`, "Upcoming", "Paid", "Suresh Kumar"],
  ["T-068727-611", "Rohit Shetty", "Formal Suit", "May 21, 2025", "May 26, 2025", `${money}3,600`, "Past Due", "Paid", "Rohit Sharma"],
  ["T-068727-612", "Meera Joshi", "Saree Blouse", "May 22, 2025", "June 01, 2025", `${money}1,100`, "Upcoming", "Pending", "Anjali Mehta"],
  ["T-068727-613", "Vandana Desai", "Indo-Western Gown", "May 22, 2025", "-", `${money}5,500`, "Draft", "Pending", "Not Assigned"],
  ["T-068727-614", "Kavya Nair", "Anarkali Suit", "May 23, 2025", "May 28, 2025", `${money}2,750`, "Upcoming", "Due", "Meera Joshi"],
  ["T-068727-615", "Sneha Iyer", "Lehenga", "May 15, 2025", "May 20, 2025", `${money}9,200`, "Delivered", "Paid", "Rohit Sharma"]
];

const customers = [
  ["Priya Sharma", "98765 43210", "priya.sharma@email.com", "5", `${money}24,500`, "May 22, 2025", "Active"],
  ["Anjali Reddy", "91234 56789", "anjali.reddy@email.com", "8", `${money}38,900`, "May 21, 2025", "Active"],
  ["Neha Kapoor", "99876 54321", "neha.kapoor@email.com", "3", `${money}12,850`, "May 20, 2025", "Active"],
  ["Rohit Shetty", "92345 67890", "rohit.shetty@email.com", "6", `${money}21,600`, "May 19, 2025", "Active"],
  ["Meera Joshi", "90123 45678", "meera.joshi@email.com", "4", `${money}15,300`, "May 18, 2025", "Active"],
  ["Vandana Desai", "98765 11223", "vandana.desai@email.com", "2", `${money}8,450`, "May 15, 2025", "Inactive"],
  ["Kavya Nair", "81234 55678", "kavya.nair@email.com", "7", `${money}29,750`, "May 14, 2025", "Active"],
  ["Sneha Iyer", "90112 33445", "sneha.iyer@email.com", "3", `${money}11,200`, "May 10, 2025", "Inactive"]
];

const staff = [
  ["Rohit Sharma", "Senior Tailor", "98765 43210", "9:00 AM - 7:00 PM", "Active", "Present", `${money}18,000`, `${money}16,000`, `${money}2,000`],
  ["Anjali Mehta", "Designer", "91234 56789", "10:00 AM - 6:00 PM", "Active", "Present", `${money}20,000`, `${money}20,000`, `${money}0`],
  ["Meera Joshi", "Tailor", "99876 54321", "9:30 AM - 6:30 PM", "Active", "On Leave", `${money}15,000`, `${money}12,000`, `${money}3,000`],
  ["Suresh Kumar", "Cutter", "92345 67890", "9:00 AM - 6:00 PM", "Active", "Present", `${money}16,000`, `${money}16,000`, `${money}0`],
  ["Pooja Verma", "Helper", "90123 45678", "9:00 AM - 5:00 PM", "Active", "Present", `${money}10,000`, `${money}8,500`, `${money}1,500`]
];

const paymentRows = [
  ["Riya Sharma", "Lehenga / #ORD-1258", `${money}7,000`, `${money}5,000`, `${money}2,000`, "Partial", "UPI"],
  ["Karan Singh", "Sherwani / #ORD-1256", `${money}9,500`, `${money}9,500`, `${money}0`, "Paid", "UPI"],
  ["Meera Nair", "Bridal Gown / #ORD-1251", `${money}15,000`, `${money}5,000`, `${money}10,000`, "Overdue", "Cash"],
  ["Pooja Verma", "Saree Blouse / #ORD-1259", `${money}3,500`, `${money}2,500`, `${money}1,000`, "Partial", "Cash"],
  ["Arun Patel", "Kurta Set / #ORD-1248", `${money}4,000`, `${money}4,000`, `${money}0`, "Paid", "Card"],
  ["Neha Kapoor", "Anarkali Suit / #ORD-1260", `${money}6,500`, `${money}1,500`, `${money}5,000`, "Overdue", "UPI"]
];

const revenueRows = [
  ["T-068727-608", "Priya Sharma", `${money}1,450`, "Paid", "May 22, 2025"],
  ["T-068727-607", "Anjali Reddy", `${money}8,950`, "Partial", "May 22, 2025"],
  ["T-068727-606", "Neha Kapoor", `${money}2,100`, "Paid", "May 21, 2025"],
  ["T-068727-605", "Rohit Shetty", `${money}3,600`, "Paid", "May 21, 2025"],
  ["T-068727-604", "Meera Joshi", `${money}1,100`, "Pending", "-"]
];

const faqQuestions = [
  "How do I create a new order?",
  "How do I update the stitching status?",
  "How do I mark an order as delivered?",
  "Can I edit an order after creating it?",
  "How do I cancel an order?",
  "How do I duplicate an order?",
  "Where can I view my completed orders?"
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Order #ORD1254 is overdue by 4 days", time: "10m ago", read: false },
    { id: 2, text: "Fitting trial with Priya Sharma today at 10:00 AM", time: "1h ago", read: false },
    { id: 3, text: "Advance payment of ₹5,000 received from Riya Sharma", time: "2h ago", read: false }
  ]);

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <main className="app-shell">
      <Sidebar page={page} setPage={setPage} onLogout={() => setLoggedIn(false)} />
      <section className="content">
        <Topbar page={page} setPage={setPage} onLogout={() => setLoggedIn(false)} notifications={notifications} setNotifications={setNotifications} />
        <PageRouter page={page} setPage={setPage} />
      </section>
    </main>
  );
}

function LoginPage({ onLogin }) {
  const [authMode, setAuthMode] = useState("login");
  const [signupStep, setSignupStep] = useState("basic");
  const [forgotMode, setForgotMode] = useState(false);

  const resetAuth = (mode) => {
    setAuthMode(mode);
    setSignupStep("basic");
    setForgotMode(false);
  };

  return (
    <main className="login-shell auth-shell" style={{ backgroundImage: `url(${tailoringBg})` }}>
      <section className={`login-card auth-card ${authMode === "signup" ? "signup-mode" : "login-mode"}`}>
        {authMode === "login" && !forgotMode && (
          <LoginForm 
            onLogin={onLogin} 
            onForgot={() => setForgotMode(true)} 
            onSignup={() => resetAuth("signup")} 
          />
        )}
        {authMode === "login" && forgotMode && (
          <ForgotPassword onBack={() => setForgotMode(false)} />
        )}
        {authMode === "signup" && signupStep === "basic" && (
          <SignupForm 
            onContinue={() => setSignupStep("verify")} 
            onLogin={() => resetAuth("login")} 
          />
        )}
        {authMode === "signup" && signupStep === "verify" && (
          <VerifySignup onBack={() => setSignupStep("basic")} onLogin={onLogin} />
        )}
      </section>
    </main>
  );
}

function LoginForm({ onLogin, onForgot, onSignup }) {
  return (
    <form className="auth-form" onSubmit={(event) => { event.preventDefault(); onLogin(); }}>
      <div className="auth-logo"><Brand /></div>
      <div className="auth-heading">
        <span>Welcome back</span>
        <h2>Sign in to your boutique</h2>
      </div>
      <div className="auth-fields">
        <label>Mobile / Email<input defaultValue="test@tailorpro.com" placeholder="Enter mobile number or email" /></label>
        <label>Password<input type="password" defaultValue="tailorpro" placeholder="Enter password" /></label>
      </div>
      <button type="submit" className="primary-button login-button">Login</button>
      <button className="text-link forgot-pass-link" type="button" onClick={onForgot}>Forgot password?</button>
      <p className="auth-switch">New to TailorPro? <button className="reg-link" type="button" onClick={onSignup}>Create account</button></p>
    </form>
  );
}

function ForgotPassword({ onBack }) {
  return (
    <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
      <h2>Forgot Password</h2>
      <p>Enter your mobile number or email. We'll send a secure reset code.</p>
      <label>Mobile Number / Email<input placeholder="Enter mobile number or email" /></label>
      <button className="primary-button login-button" type="button"><Send size={17} /> Send Reset Code</button>
      <button className="text-link" type="button" onClick={onBack}>Back to login</button>
    </form>
  );
}

function SignupForm({ onContinue, onLogin }) {
  return (
    <form className="auth-form signup-form" onSubmit={(event) => { event.preventDefault(); onContinue(); }}>
      <div className="auth-heading">
        <span>Start managing beautifully</span>
        <h2>Create your account</h2>
      </div>
      <div className="auth-grid">
        <label>First name<input placeholder="First name" /></label>
        <label>Last name<input placeholder="Last name" /></label>
        <label>Email<input type="email" placeholder="name@boutique.com" /></label>
        <label>Business Name<input placeholder="Boutique name" /></label>
        <label>Country<select defaultValue="India"><option>India</option><option>United States</option><option>United Kingdom</option><option>UAE</option></select></label>
        <label>Phone number<input placeholder="+91 98765 43210" /></label>
        <label>Your Password<input type="password" placeholder="Create password" /></label>
        <label>Confirm Password<input type="password" placeholder="Confirm password" /></label>
      </div>
      <label className="terms-row"><input type="checkbox" defaultChecked /> I agree to the terms.</label>
      <button className="primary-button login-button">Verify with OTP</button>
      <p className="auth-switch">Already have an account? <button className="login-link" type="button" onClick={onLogin}>Login</button></p>
    </form>
  );
}

function VerifySignup({ onBack, onLogin }) {
  return (
    <form className="auth-form" onSubmit={(event) => { event.preventDefault(); onLogin(); }}>
      <h2>Verify Account</h2>
      <p>Verify mobile number and email with the OTP sent to your inbox and phone.</p>
      <div className="verify-options">
        <article><Phone size={18} /><div><strong>Mobile OTP</strong><span>Sent to +91 98765 43210</span></div></article>
        <article><Mail size={18} /><div><strong>Email OTP</strong><span>Sent to name@boutique.com</span></div></article>
      </div>
      <label>Enter OTP<input placeholder="6 digit code" maxLength="6" /></label>
      <button className="primary-button login-button"><ShieldCheck size={17} /> Verify & Continue</button>
      <button className="text-link" type="button" onClick={onBack}>Edit basic info</button>
    </form>
  );
}

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark"><Scissors size={28} /></div>
      <div><div className="brand-name">Tailor<span>Pro</span></div><div className="brand-subtitle">Boutique Management</div></div>
    </div>
  );
}

function Sidebar({ page, setPage, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Brand />
        <button className="boutique-select" onClick={() => setPage("settings")}> 
          <span>Active Boutique</span><strong>Test Bot 1</strong><ChevronDown size={16} />
        </button>
        <nav className="nav-list">
          {navItems.map(([key, label, Icon]) => (
            <button className={page === key ? "active" : ""} key={key} onClick={() => setPage(key)}>
              <Icon size={19} /><span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="sidebar-bottom">
        <div className="pro-card">
          <div className="pro-title"><Crown size={19} /> Go Pro</div>
          <p>Concierge analytics, WhatsApp alerts, automated reminders, and priority insights.</p>
          <button onClick={() => setPage("settings")}>Upgrade Now</button>
        </div>
        <button className="logout-link" onClick={onLogout}><LogOut size={17} /> Logout</button>
      </div>
    </aside>
  );
}

function Topbar({ page, setPage, onLogout, notifications, setNotifications }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const toggleRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const title = page === "dashboard" ? "Good morning, Test User!" : titleFor(page);
  return (
    <header className="topbar">
      <div><h1>{title}</h1><p>{subtitleFor(page)}</p></div>
      <div className="topbar-actions">
        <label className="search"><Search size={18} /><input placeholder="Search orders, customers, payments..." /></label>
        
        {/* Primary creation action */}
        <button className="primary-button topbar-new-order" onClick={() => setPage("addOrder")}>
          <Plus size={16} /> New Order
        </button>

        {/* Bell notification button toggles dropdown */}
        <div className="notify-container">
          <button className="icon-button notify" onClick={() => setShowNotifications(!showNotifications)}>
            <Bell size={19} />
            {unreadCount > 0 && <b>{unreadCount}</b>}
          </button>

          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="dropdown-header">
                <h3>Notifications</h3>
                {unreadCount > 0 && (
                  <button className="mark-read-btn" onClick={markAllRead}>Mark all read</button>
                )}
              </div>
              <div className="dropdown-list">
                {notifications.length === 0 ? (
                  <p className="no-notifications">No notifications</p>
                ) : (
                  notifications.map(item => (
                    <div 
                      key={item.id} 
                      className={`notification-item ${item.read ? 'read' : 'unread'}`}
                      onClick={() => toggleRead(item.id)}
                    >
                      <span className="dot"></span>
                      <div className="noti-content">
                        <p>{item.text}</p>
                        <span className="noti-time">{item.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <button className="date-picker" onClick={() => setPage("calendar")}><CalendarDays size={17} /> May 22, 2025</button>
        <button className="profile-chip" onClick={() => setPage("settings")}><span>AR</span><strong>Arjun Tailors</strong></button>
      </div>
    </header>
  );
}

function titleFor(page) {
  return {
    orders: "Orders",
    addOrder: "Create Order",
    customers: "Customers",
    addCustomer: "Add New Customer",
    enquiries: "Enquiries",
    appointments: "Appointments",
    calendar: "Smart Calendar",
    staffs: "Staff Management",
    payments: "Payments",
    reports: "Revenue",
    faqs: "How can we help you?",
    settings: "Settings"
  }[page] || "Dashboard";
}

function subtitleFor(page) {
  return {
    dashboard: "Here's what's happening at your boutique today.",
    orders: "Manage all your customer orders in one place.",
    addOrder: "Orders > Create Order",
    customers: "Manage all your customers and their order history.",
    addCustomer: "Customers > Add New Customer",
    enquiries: "Review customer messages and convert interest into fittings.",
    appointments: "Track fittings, trials, consultations, and measurements.",
    calendar: "View your day at a glance. Click any count to see details.",
    staffs: "Manage your team, schedules, wages and track performance.",
    payments: "Track all payments, due amounts and collections.",
    reports: "Track your income, payments and growth.",
    faqs: "Find answers to common questions about using TailorPro.",
    settings: "Manage boutique profile, preferences, alerts and access."
  }[page] || "";
}

function Panel({ title, icon: Icon, action, children, className = "" }) {
  return (
    <section className={`panel ${className}`}>
      {(title || action) && (
        <div className="panel-head">
          <div className="panel-title">{Icon && <span className="small-icon"><Icon size={17} /></span>}<h2>{title}</h2></div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

function MetricCard({ item }) {
  const [label, value, change, Icon, tone] = item;
  return <section className={`metric-card ${tone}`}><div className="metric-icon"><Icon size={24} /></div><p>{label}</p><strong>{value}</strong><span>{change}</span></section>;
}

function Badge({ label }) {
  const key = String(label).toLowerCase().replaceAll(" ", "-").replaceAll("/", "");
  return <span className={`badge ${key}`}>{label}</span>;
}

function DataTable({ headers, rows, actions = true }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{headers.map((head) => <th key={head}>{head}</th>)}{actions && <th>Actions</th>}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")}>
              {row.map((cell, index) => <td key={`${cell}-${index}`}>{isBadgeCell(cell) ? <Badge label={cell} /> : cell}</td>)}
              {actions && <td className="actions"><button><Edit3 size={15} /></button><button><MoreVertical size={16} /></button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function isBadgeCell(cell) {
  return ["Overdue", "Due Today", "In Progress", "Ready", "Delivered", "Past Due", "Upcoming", "Paid", "Partial", "Pending", "Draft", "Due", "Active", "Inactive", "Present", "On Leave"].includes(cell);
}

function Tabs({ tabs, active, setActive }) {
  return <div className="tabs">{tabs.map((tab) => <button key={tab} className={active === tab ? "selected" : ""} onClick={() => setActive(tab)}>{tab}</button>)}</div>;
}

function FormGrid({ fields, textarea }) {
  return <div className="form-grid">{fields.map((field) => <label className={textarea && field.includes("Special") ? "field full" : "field"} key={field}>{field}{textarea && field.includes("Special") ? <textarea placeholder="Any specific preferences or requirements?" /> : <input placeholder={field.includes("*") ? "Required" : "Enter details"} />}</label>)}</div>;
}

function PaymentSidebar() {
  return <div className="side-column"><Panel title="Upcoming Due Payments" icon={AlertTriangle}><InfoList rows={[["Meera Nair", `${money}10,000 Tomorrow`], ["Neha Kapoor", `${money}5,000 3 Days Left`], ["Pooja Verma", `${money}1,000 2 Days Left`]]} /></Panel><Panel title="Collect Before Delivery" icon={Bell}><p className="panel-note">3 deliveries have pending payments.</p><button className="primary-button fill"><Send size={16} /> Send Payment Reminders</button></Panel><Panel title="Payment Overview" icon={Wallet}><Donut label={`${money}1,24,200`} /><InfoList rows={[["Collected", `${money}42,250 (34%)`], ["Pending", `${money}48,600 (39%)`], ["Overdue", `${money}33,350 (27%)`]]} /></Panel></div>;
}

function LineChartMock() {
  return <div className="chart-mock"><svg viewBox="0 0 760 260" role="img"><polyline points="20,170 130,85 240,160 350,110 460,205 570,145 680,185 740,125" fill="none" stroke="#8b6d3f" strokeWidth="3" /><polyline points="20,205 130,145 240,198 350,160 460,220 570,180 680,210 740,170" fill="none" stroke="#c9bfae" strokeWidth="2" strokeDasharray="5 5" /></svg></div>;
}

function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <PageStack>
      <div className="faq-hero"><div><h2>How can we help you?</h2><p>Find answers to common questions about using TailorPro.</p><label className="search wide-search"><Search size={18} /><input placeholder="Search for help..." /></label></div><Sparkles size={60} /></div>
      <div className="faq-grid">
        <Panel title="Categories" icon={FileQuestion}><div className="category-list">{["Orders", "Payments", "Measurements", "Calendar", "Customers", "WhatsApp", "Store Setup", "General"].map((item) => <button className={item === "Orders" ? "active" : ""} key={item}>{item}</button>)}</div></Panel>
        <Panel title="Orders" icon={ShoppingBag} className="span-2">{faqQuestions.map((question, index) => <article className="faq-item" key={question}><button onClick={() => setOpen(open === index ? -1 : index)}>{question}<ChevronDown size={16} /></button>{open === index && <p>Go to Orders, add customer details, select item, add measurements, set delivery date and save. Your order will be created successfully.</p>}</article>)}</Panel>
        <div className="side-column"><Panel title="Chat on WhatsApp" icon={MessageCircle}><p className="panel-note">Get instant help from our support team.</p><button className="primary-button fill">Chat Now</button></Panel><Panel title="Watch Tutorials" icon={Play}><p className="panel-note">Step-by-step videos to help you use TailorPro.</p><button className="secondary-button">Watch Now</button></Panel><Panel title="Contact Support" icon={Mail}><p className="panel-note">Can't find what you're looking for? We're here.</p><button className="secondary-button">Contact Us</button></Panel></div>
      </div>
    </PageStack>
  );
}


function SettingsPage() {
  return <PageStack><div className="settings-grid"><Panel title="Boutique Profile" icon={Home}><FormGrid fields={["Boutique Name", "Owner Name", "Phone", "Email", "Address"]} /></Panel><Panel title="Notification Preferences" icon={Bell}><InfoList rows={[["WhatsApp Reminders", "Enabled"], ["Payment Alerts", "Enabled"], ["Overdue Orders", "Enabled"], ["Daily Summary", "8:00 AM"]]} /></Panel><Panel title="Security" icon={ShieldCheck}><InfoList rows={[["Password", "Updated recently"], ["Two-step verification", "Ready"], ["Team access", "5 members"]]} /></Panel></div></PageStack>;
}

function Toolbar({ left, right }) {
  return <div className="toolbar"><div>{left}</div><div>{right}</div></div>;
}

function PageStack({ children }) {
  return <div className="page-stack">{children}</div>;
}

function InfoList({ rows }) {
  return <div className="info-list">{rows.map(([left, right]) => <p key={`${left}-${right}`}><span>{left}</span><strong>{right}</strong></p>)}</div>;
}

function Donut({ label }) {
  return <div className="donut"><span>{label}</span></div>;
}

function Pagination({ label }) {
  return <div className="pagination"><span>{label}</span><div><button><ChevronLeft size={15} /></button><button className="active">1</button><button>2</button><button>3</button><button><ChevronRight size={15} /></button></div></div>;
}

createRoot(document.getElementById("root")).render(<App />);
