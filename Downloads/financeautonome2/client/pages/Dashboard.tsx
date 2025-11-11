import { useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Filter,
  Calendar,
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 4000, expenses: 2400 },
  { month: "Feb", revenue: 3000, expenses: 1398 },
  { month: "Mar", revenue: 2000, expenses: 9800 },
  { month: "Apr", revenue: 2780, expenses: 3908 },
  { month: "May", revenue: 1890, expenses: 4800 },
  { month: "Jun", revenue: 2390, expenses: 3800 },
  { month: "Jul", revenue: 3490, expenses: 4300 },
];

const categoryData = [
  { name: "Salaries", value: 35, fill: "#2E5DB8" },
  { name: "Office Supplies", value: 25, fill: "#0EA752" },
  { name: "Travel", value: 20, fill: "#F59E0B" },
  { name: "Equipment", value: 15, fill: "#EF4444" },
  { name: "Other", value: 5, fill: "#8B5CF6" },
];

const stats = [
  {
    label: "Total Revenue (YTD)",
    value: "$24,590",
    change: "+12.5%",
    positive: true,
    icon: TrendingUp,
  },
  {
    label: "Total Expenses (YTD)",
    value: "$18,420",
    change: "-5.2%",
    positive: true,
    icon: TrendingDown,
  },
  {
    label: "Net Income (YTD)",
    value: "$6,170",
    change: "+8.3%",
    positive: true,
    icon: DollarSign,
  },
  {
    label: "Profit Margin",
    value: "25.1%",
    change: "+2.1%",
    positive: true,
    icon: TrendingUp,
  },
];

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("ytd");

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your financial overview.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-muted-foreground" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg bg-card text-foreground hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="mtd">This Month</option>
            <option value="qtd">This Quarter</option>
            <option value="ytd">Year to Date</option>
            <option value="all">All Time</option>
          </select>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-card text-foreground hover:bg-secondary transition-colors">
          <Filter className="w-5 h-5" />
          <span>Filter</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-card rounded-lg border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {stat.label}
                  </p>
                  <h3 className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </h3>
                </div>
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Icon
                    className={`w-5 h-5 ${
                      stat.positive ? "text-success" : "text-danger"
                    }`}
                  />
                </div>
              </div>
              <p className="text-sm text-success font-medium">{stat.change}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue vs Expenses */}
        <div className="lg:col-span-2 bg-card rounded-lg border border-border p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Revenue vs Expenses
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="hsl(var(--success))"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="hsl(var(--destructive))"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Expense Categories */}
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Expense Categories
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                  color: "hsl(var(--foreground))",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Breakdown */}
      <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Monthly Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.5rem",
                color: "hsl(var(--foreground))",
              }}
            />
            <Legend />
            <Bar dataKey="revenue" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} />
            <Bar
              dataKey="expenses"
              fill="hsl(var(--destructive))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Transactions */}
      <div className="mt-8 bg-card rounded-lg border border-border p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Recent Transactions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Description
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Category
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Type
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  date: "2024-01-15",
                  description: "Client Invoice #2024-001",
                  category: "Consulting",
                  type: "Income",
                  amount: "+$5,000",
                  positive: true,
                },
                {
                  date: "2024-01-14",
                  description: "Office Supplies",
                  category: "Office Supplies",
                  type: "Expense",
                  amount: "-$245.50",
                  positive: false,
                },
                {
                  date: "2024-01-12",
                  description: "Team Lunch Meeting",
                  category: "Meals & Entertainment",
                  type: "Expense",
                  amount: "-$125.75",
                  positive: false,
                },
                {
                  date: "2024-01-10",
                  description: "Software License",
                  category: "Software",
                  type: "Expense",
                  amount: "-$99.99",
                  positive: false,
                },
                {
                  date: "2024-01-08",
                  description: "Freelance Payment",
                  category: "Consulting",
                  type: "Income",
                  amount: "+$2,500",
                  positive: true,
                },
              ].map((transaction, index) => (
                <tr key={index} className="border-b border-border hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-4 text-sm text-foreground">
                    {transaction.date}
                  </td>
                  <td className="py-3 px-4 text-sm text-foreground">
                    {transaction.description}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {transaction.category}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        transaction.type === "Income"
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {transaction.type}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 text-sm font-medium text-right ${
                      transaction.positive ? "text-success" : "text-destructive"
                    }`}
                  >
                    {transaction.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
}
