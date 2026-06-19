import DashboardPage from "../pages/DashboardPage";
import OrdersPage from "../pages/OrdersPage";
import AddOrderPage from "../pages/AddOrderPage";
import CustomersPage from "../pages/CustomersPage";
import AddCustomerPage from "../pages/AddCustomerPage";
import EnquiriesPage from "../pages/EnquiriesPage";
import AppointmentsPage from "../pages/AppointmentsPage";
import CalendarPage from "../pages/CalendarPage";
import StaffPage from "../pages/StaffPage";
import PaymentsPage from "../pages/PaymentsPage";
import RevenuePage from "../pages/RevenuePage";
import FaqPage from "../pages/FaqPage";
import SettingsPage from "../pages/SettingsPage";

export default function PageRouter({ page, setPage }) {
  const pages = {
    dashboard: <DashboardPage setPage={setPage} />,
    orders: <OrdersPage setPage={setPage} />,
    addOrder: <AddOrderPage setPage={setPage} />,
    customers: <CustomersPage setPage={setPage} />,
    addCustomer: <AddCustomerPage setPage={setPage} />,
    enquiries: <EnquiriesPage />,
    appointments: <AppointmentsPage />,
    calendar: <CalendarPage setPage={setPage} />,
    staffs: <StaffPage />,
    payments: <PaymentsPage />,
    reports: <RevenuePage />,
    faqs: <FaqPage setPage={setPage} />,
    settings: <SettingsPage />
  };

  return pages[page] || pages.dashboard;
}
