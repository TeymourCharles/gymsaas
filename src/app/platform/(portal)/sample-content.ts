type ModuleContent = {
  description: string;
  metrics: { label: string; value: string }[];
  columns: string[];
  rows: string[][];
};

export const sampleContent: Record<string, ModuleContent> = {
  dashboard: {
    description: "An overview of platform activity and subscription performance.",
    metrics: [
      { label: "Active tenants", value: "24" },
      { label: "Active subscriptions", value: "21" },
      { label: "Payments this month", value: "₱186,000" },
    ],
    columns: ["Report", "Period", "Summary"],
    rows: [
      ["Subscription growth", "This month", "3 new subscriptions"],
      ["Payment collection", "This month", "₱186,000 collected"],
    ],
  },
  tenants: {
    description: "Manage gym businesses using the platform.",
    metrics: [
      { label: "Total tenants", value: "28" },
      { label: "Active", value: "24" },
      { label: "Pending", value: "4" },
    ],
    columns: ["Business", "Contact", "Status"],
    rows: [
      ["Northside Fitness", "owner@northside.example", "Active"],
      ["Peak Strength Gym", "hello@peakstrength.example", "Pending"],
    ],
  },
  branches: {
    description: "View branches registered under each tenant.",
    metrics: [
      { label: "Total branches", value: "42" },
      { label: "Open", value: "39" },
      { label: "Tenants with branches", value: "24" },
    ],
    columns: ["Branch", "Tenant", "Location"],
    rows: [
      ["Downtown", "Northside Fitness", "Makati"],
      ["West Wing", "Peak Strength Gym", "Quezon City"],
    ],
  },
  "saas-plans": {
    description: "Set subscription plans for gym businesses.",
    metrics: [
      { label: "Available plans", value: "3" },
      { label: "Most selected", value: "Growth" },
      { label: "Active subscribers", value: "21" },
    ],
    columns: ["Plan", "Monthly price", "Branch limit"],
    rows: [
      ["Starter", "₱1,499", "1 branch"],
      ["Growth", "₱2,999", "3 branches"],
      ["Scale", "₱4,999", "Unlimited"],
    ],
  },
  subscriptions: {
    description: "Track tenant plans, renewals, and subscription status.",
    metrics: [
      { label: "Active", value: "21" },
      { label: "Expiring soon", value: "3" },
      { label: "Past due", value: "2" },
    ],
    columns: ["Tenant", "Plan", "Status"],
    rows: [
      ["Northside Fitness", "Growth", "Active"],
      ["Peak Strength Gym", "Starter", "Past due"],
    ],
  },
  "subscription-payments": {
    description: "Review payments made for SaaS subscriptions.",
    metrics: [
      { label: "Collected this month", value: "₱186,000" },
      { label: "Transactions", value: "32" },
      { label: "Pending", value: "2" },
    ],
    columns: ["Tenant", "Amount", "Status"],
    rows: [
      ["Northside Fitness", "₱2,999", "Paid"],
      ["Peak Strength Gym", "₱1,499", "Pending"],
    ],
  },
  "tenant-users": {
    description: "View people assigned to tenant accounts.",
    metrics: [
      { label: "Total users", value: "86" },
      { label: "Active", value: "79" },
      { label: "Invited", value: "7" },
    ],
    columns: ["User", "Tenant", "Role"],
    rows: [
      ["Alex Rivera", "Northside Fitness", "Owner"],
      ["Sam Cruz", "Northside Fitness", "Branch Manager"],
    ],
  },
  "tenant-roles": {
    description: "Review roles available within tenant businesses.",
    metrics: [
      { label: "Roles", value: "4" },
      { label: "Assignments", value: "86" },
      { label: "Custom roles", value: "1" },
    ],
    columns: ["Role", "Scope", "Users"],
    rows: [
      ["Owner", "All branches", "24"],
      ["Branch Manager", "Assigned branches", "18"],
    ],
  },
  "platform-users": {
    description: "Manage people who administer the SaaS platform.",
    metrics: [
      { label: "Platform users", value: "6" },
      { label: "Active", value: "5" },
      { label: "Invited", value: "1" },
    ],
    columns: ["User", "Email", "Role"],
    rows: [
      ["Jordan Lee", "jordan@platform.example", "Administrator"],
      ["Taylor Reyes", "taylor@platform.example", "Support"],
    ],
  },
  "platform-roles": {
    description: "Define access levels for platform administrators.",
    metrics: [
      { label: "Roles", value: "3" },
      { label: "Permissions", value: "18" },
      { label: "Assigned users", value: "6" },
    ],
    columns: ["Role", "Access", "Users"],
    rows: [
      ["Administrator", "Full platform access", "2"],
      ["Support", "Tenant support", "3"],
    ],
  },
  "audit-logs": {
    description: "Review recent administrative activity.",
    metrics: [
      { label: "Events today", value: "18" },
      { label: "This week", value: "94" },
      { label: "Users active today", value: "4" },
    ],
    columns: ["Action", "Actor", "When"],
    rows: [
      ["Updated tenant", "Jordan Lee", "Today, 10:42 AM"],
      ["Changed plan", "Taylor Reyes", "Yesterday, 3:15 PM"],
    ],
  },
};
