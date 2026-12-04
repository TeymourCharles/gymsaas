type ModuleContent = {
  description: string;
  metrics: { label: string; value: string }[];
  columns: string[];
  rows: string[][];
};

export const sampleContent: Record<string, ModuleContent> = {
  customers: {
    description: "Register and manage gym customers.",
    metrics: [{ label: "Customers", value: "248" }, { label: "New this month", value: "18" }, { label: "Active members", value: "183" }],
    columns: ["Customer", "Email", "Status"],
    rows: [["Alex Rivera", "alex@example.com", "Active"], ["Jamie Cruz", "jamie@example.com", "Active"]],
  },
  "membership-plans": {
    description: "Create daily, monthly, and annual membership plans.",
    metrics: [{ label: "Plans", value: "6" }, { label: "Most popular", value: "Monthly" }, { label: "Active plans", value: "5" }],
    columns: ["Plan", "Duration", "Price"],
    rows: [["Day Pass", "1 day", "₱250"], ["Monthly", "1 month", "₱1,500"], ["Annual", "1 year", "₱15,000"]],
  },
  memberships: {
    description: "Create, renew, and monitor customer memberships.",
    metrics: [{ label: "Active", value: "183" }, { label: "Expiring soon", value: "12" }, { label: "Renewed this month", value: "26" }],
    columns: ["Customer", "Plan", "Expires"],
    rows: [["Alex Rivera", "Monthly", "Dec 28, 2026"], ["Jamie Cruz", "Annual", "Mar 12, 2027"]],
  },
  payments: {
    description: "Record membership payments and other collections.",
    metrics: [{ label: "Collected this month", value: "₱84,500" }, { label: "Transactions", value: "72" }, { label: "Pending", value: "4" }],
    columns: ["Customer", "Amount", "Method"],
    rows: [["Alex Rivera", "₱1,500", "GCash"], ["Jamie Cruz", "₱15,000", "Card"]],
  },
  "outstanding-balances": {
    description: "Monitor and settle unpaid membership balances.",
    metrics: [{ label: "Outstanding", value: "₱12,750" }, { label: "Customers with balances", value: "9" }, { label: "Overdue", value: "3" }],
    columns: ["Customer", "Balance", "Due date"],
    rows: [["Sam Lee", "₱1,500", "Dec 10, 2026"], ["Taylor Santos", "₱750", "Dec 15, 2026"]],
  },
  "check-in": {
    description: "Validate membership eligibility and record gym access.",
    metrics: [{ label: "Checked in now", value: "18" }, { label: "Visits today", value: "64" }, { label: "Denied entries", value: "2" }],
    columns: ["Customer", "Time", "Access"],
    rows: [["Alex Rivera", "8:42 AM", "Checked in"], ["Jamie Cruz", "9:15 AM", "Checked out"]],
  },
  attendance: {
    description: "Monitor customer attendance history.",
    metrics: [{ label: "Visits today", value: "64" }, { label: "This week", value: "386" }, { label: "Average daily visits", value: "58" }],
    columns: ["Customer", "Branch", "Visit"],
    rows: [["Alex Rivera", "Downtown", "Today, 8:42 AM"], ["Jamie Cruz", "Downtown", "Today, 9:15 AM"]],
  },
  reports: {
    description: "Review collections, memberships, and attendance reports.",
    metrics: [{ label: "Collections", value: "₱84,500" }, { label: "Active memberships", value: "183" }, { label: "Visits this month", value: "1,420" }],
    columns: ["Report", "Period", "Summary"],
    rows: [["Collections", "This month", "₱84,500"], ["Attendance", "This month", "1,420 visits"]],
  },
  branches: {
    description: "Manage branches within your subscription limits.",
    metrics: [{ label: "Branches", value: "2" }, { label: "Branch limit", value: "3" }, { label: "Open today", value: "2" }],
    columns: ["Branch", "Location", "Status"],
    rows: [["Downtown", "Makati", "Open"], ["North", "Quezon City", "Open"]],
  },
  "payment-methods": {
    description: "Configure cash, GCash, Maya, and other payment methods.",
    metrics: [{ label: "Enabled methods", value: "4" }, { label: "Most used", value: "GCash" }, { label: "Digital methods", value: "3" }],
    columns: ["Method", "Type", "Status"],
    rows: [["Cash", "In person", "Enabled"], ["GCash", "E-wallet", "Enabled"], ["Maya", "E-wallet", "Enabled"]],
  },
  users: {
    description: "Manage employees and branch assignments.",
    metrics: [{ label: "Employees", value: "12" }, { label: "Active", value: "11" }, { label: "Invited", value: "1" }],
    columns: ["Employee", "Role", "Branch"],
    rows: [["Morgan Reyes", "Manager", "Downtown"], ["Casey Tan", "Front Desk", "North"]],
  },
  roles: {
    description: "Create tenant roles and assign permissions.",
    metrics: [{ label: "Roles", value: "4" }, { label: "Assigned users", value: "12" }, { label: "Custom roles", value: "1" }],
    columns: ["Role", "Access", "Users"],
    rows: [["Owner", "All branches", "1"], ["Manager", "Assigned branch", "2"]],
  },
  subscription: {
    description: "View your SaaS plan and subscription payment history.",
    metrics: [{ label: "Current plan", value: "Growth" }, { label: "Branch limit", value: "3" }, { label: "Monthly price", value: "₱2,999" }],
    columns: ["Invoice", "Amount", "Status"],
    rows: [["December 2026", "₱2,999", "Paid"], ["November 2026", "₱2,999", "Paid"]],
  },
  "audit-logs": {
    description: "Monitor activity within your business.",
    metrics: [{ label: "Events today", value: "22" }, { label: "This week", value: "113" }, { label: "Active staff", value: "8" }],
    columns: ["Action", "User", "When"],
    rows: [["Renewed membership", "Morgan Reyes", "Today, 9:20 AM"], ["Recorded payment", "Casey Tan", "Today, 8:55 AM"]],
  },
};
