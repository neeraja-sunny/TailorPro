import { ShoppingBag, IndianRupee, Users, Hourglass, CheckCircle2, Gift, AlertTriangle } from "lucide-react";

export const money = "\u20B9";

export const metricData = [
  ["Total Orders", "124", "+ 12% from last month", ShoppingBag, "violet"],
  ["Total Revenue", `${money}1,24,680`, "+ 18% from last month", IndianRupee, "sand"],
  ["Total Customers", "86", "+ 8% from last month", Users, "sage"],
  ["Pending Orders", "21", "+ 5% from last month", Hourglass, "amber"],
  ["Delivered Orders", "78", "+ 15% from last month", CheckCircle2, "blue"],
  ["Ready Orders", "14", "+ 10% from last month", Gift, "sage"],
  ["Overdue Orders", "7", "+ 16% from last month", AlertTriangle, "rust"]
];

export const enquiries = [
  ["PS", "Priya Sharma", "I need a designer blouse for my saree. Please share some options.", "10:30 AM", "rose"],
  ["AR", "Anjali Reddy", "Do you customize bridal lehengas? I need details.", "09:15 AM", "lavender"],
  ["NK", "Neha Kapoor", "Looking for a simple kurti stitching. Please let me know the price.", "Yesterday", "sage"],
  ["RS", "Rohit Shetty", "Need alterations for my formal suit. How soon can it be done?", "Yesterday", "mint"],
  ["VD", "Vandana Desai", "Interested in party wear dress stitching.", "20 May, 2025", "sand"]
];

export const appointments = [
  ["10:00 AM", "Blouse Fitting", "Priya Sharma"],
  ["11:30 AM", "Lehenga Measurement", "Anjali Reddy"],
  ["02:00 PM", "Suit Alteration", "Rohit Shetty"],
  ["04:30 PM", "Kurti Trial", "Neha Kapoor"]
];

export const upcomingAppointments = [
  ["Tomorrow, 10:00 AM", "Designer Consultation", "Meera Joshi"],
  ["Tomorrow, 12:00 PM", "Kids Wear Measurement", "Sneha Iyer"]
];

export const dueOrders = [
  ["#ORD1254", "Priya Sharma", "Designer Blouse", "May 18, 2025", "-4 days", "Overdue"],
  ["#ORD1255", "Anjali Reddy", "Bridal Lehenga", "May 19, 2025", "-3 days", "Overdue"],
  ["#ORD1256", "Neha Kapoor", "Party Wear Kurti", "May 20, 2025", "-2 days", "Overdue"],
  ["#ORD1257", "Rohit Shetty", "Formal Suit", "May 21, 2025", "-1 day", "Overdue"],
  ["#ORD1258", "Meera Joshi", "Saree Blouse", "May 22, 2025", "0 days", "Due Today"]
];

export const totalOrders = [
  ["#ORD1259", "Kavya Nair", "Anarkali Suit", "May 22, 2025", "May 28, 2025", "In Progress"],
  ["#ORD1260", "Sneha Iyer", "Lehenga", "May 22, 2025", "May 29, 2025", "In Progress"],
  ["#ORD1261", "Aisha Khan", "Designer Blouse", "May 21, 2025", "May 27, 2025", "Ready"],
  ["#ORD1262", "Divya Patel", "Kurti Set", "May 21, 2025", "May 26, 2025", "Ready"],
  ["#ORD1263", "Sakshi Gupta", "Gown", "May 20, 2025", "May 25, 2025", "Delivered"]
];

export const allOrders = [
  ["T-068727-608", "Priya Sharma", "Designer Blouse", "May 18, 2025", "May 25, 2025", `${money}1,450`, "Past Due", "Paid", "Rohit Sharma"],
  ["T-068727-609", "Anjali Reddy", "Bridal Lehenga", "May 19, 2025", "May 29, 2025", `${money}8,950`, "Upcoming", "Partial", "Meera Joshi"],
  ["T-068727-610", "Neha Kapoor", "Party Wear Kurti", "May 20, 2025", "May 30, 2025", `${money}2,100`, "Upcoming", "Paid", "Suresh Kumar"],
  ["T-068727-611", "Rohit Shetty", "Formal Suit", "May 21, 2025", "May 26, 2025", `${money}3,600`, "Past Due", "Paid", "Rohit Sharma"],
  ["T-068727-612", "Meera Joshi", "Saree Blouse", "May 22, 2025", "June 01, 2025", `${money}1,100`, "Upcoming", "Pending", "Anjali Mehta"],
  ["T-068727-613", "Vandana Desai", "Indo-Western Gown", "May 22, 2025", "-", `${money}5,500`, "Draft", "Pending", "Not Assigned"],
  ["T-068727-614", "Kavya Nair", "Anarkali Suit", "May 23, 2025", "May 28, 2025", `${money}2,750`, "Upcoming", "Due", "Meera Joshi"],
  ["T-068727-615", "Sneha Iyer", "Lehenga", "May 15, 2025", "May 20, 2025", `${money}9,200`, "Delivered", "Paid", "Rohit Sharma"]
];

export const customers = [
  ["Priya Sharma", "98765 43210", "priya.sharma@email.com", "5", `${money}24,500`, "May 22, 2025", "Active"],
  ["Anjali Reddy", "91234 56789", "anjali.reddy@email.com", "8", `${money}38,900`, "May 21, 2025", "Active"],
  ["Neha Kapoor", "99876 54321", "neha.kapoor@email.com", "3", `${money}12,850`, "May 20, 2025", "Active"],
  ["Rohit Shetty", "92345 67890", "rohit.shetty@email.com", "6", `${money}21,600`, "May 19, 2025", "Active"],
  ["Meera Joshi", "90123 45678", "meera.joshi@email.com", "4", `${money}15,300`, "May 18, 2025", "Active"],
  ["Vandana Desai", "98765 11223", "vandana.desai@email.com", "2", `${money}8,450`, "May 15, 2025", "Inactive"],
  ["Kavya Nair", "81234 55678", "kavya.nair@email.com", "7", `${money}29,750`, "May 14, 2025", "Active"],
  ["Sneha Iyer", "90112 33445", "sneha.iyer@email.com", "3", `${money}11,200`, "May 10, 2025", "Inactive"]
];

export const staff = [
  ["Rohit Sharma", "Senior Tailor", "98765 43210", "9:00 AM - 7:00 PM", "Active", "Present", `${money}18,000`, `${money}16,000`, `${money}2,000`],
  ["Anjali Mehta", "Designer", "91234 56789", "10:00 AM - 6:00 PM", "Active", "Present", `${money}20,000`, `${money}20,000`, `${money}0`],
  ["Meera Joshi", "Tailor", "99876 54321", "9:30 AM - 6:30 PM", "Active", "On Leave", `${money}15,000`, `${money}12,000`, `${money}3,000`],
  ["Suresh Kumar", "Cutter", "92345 67890", "9:00 AM - 6:00 PM", "Active", "Present", `${money}16,000`, `${money}16,000`, `${money}0`],
  ["Pooja Verma", "Helper", "90123 45678", "9:00 AM - 5:00 PM", "Active", "Present", `${money}10,000`, `${money}8,500`, `${money}1,500`]
];

export const paymentRows = [
  ["Riya Sharma", "Lehenga / #ORD-1258", `${money}7,000`, `${money}5,000`, `${money}2,000`, "Partial", "UPI"],
  ["Karan Singh", "Sherwani / #ORD-1256", `${money}9,500`, `${money}9,500`, `${money}0`, "Paid", "UPI"],
  ["Meera Nair", "Bridal Gown / #ORD-1251", `${money}15,000`, `${money}5,000`, `${money}10,000`, "Overdue", "Cash"],
  ["Pooja Verma", "Saree Blouse / #ORD-1259", `${money}3,500`, `${money}2,500`, `${money}1,000`, "Partial", "Cash"],
  ["Arun Patel", "Kurta Set / #ORD-1248", `${money}4,000`, `${money}4,000`, `${money}0`, "Paid", "Card"],
  ["Neha Kapoor", "Anarkali Suit / #ORD-1260", `${money}6,500`, `${money}1,500`, `${money}5,000`, "Overdue", "UPI"]
];

export const revenueRows = [
  ["T-068727-608", "Priya Sharma", `${money}1,450`, "Paid", "May 22, 2025"],
  ["T-068727-607", "Anjali Reddy", `${money}8,950`, "Partial", "May 22, 2025"],
  ["T-068727-606", "Neha Kapoor", `${money}2,100`, "Paid", "May 21, 2025"],
  ["T-068727-605", "Rohit Shetty", `${money}3,600`, "Paid", "May 21, 2025"],
  ["T-068727-604", "Meera Joshi", `${money}1,100`, "Pending", "-"]
];

export const faqQuestions = [
  "How do I create a new order?",
  "How do I update the stitching status?",
  "How do I mark an order as delivered?",
  "Can I edit an order after creating it?",
  "How do I cancel an order?",
  "How do I duplicate an order?",
  "Where can I view my completed orders?"
];
