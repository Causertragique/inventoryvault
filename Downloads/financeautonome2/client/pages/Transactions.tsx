import { useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import { Plus, Filter, Download, Edit2, Trash2, Search } from "lucide-react";

const transactions = [
  {
    id: 1,
    date: "2024-01-15",
    description: "Client Invoice #2024-001",
    category: "Consulting",
    tags: ["Project A"],
    company: "Tech Solutions Inc",
    type: "income",
    amount: 5000,
  },
  {
    id: 2,
    date: "2024-01-14",
    description: "Office Supplies - Staples",
    category: "Office Supplies",
    tags: ["Operations"],
    company: "Tech Solutions Inc",
    type: "expense",
    amount: 245.5,
  },
  {
    id: 3,
    date: "2024-01-12",
    description: "Team Lunch Meeting",
    category: "Meals & Entertainment",
    tags: ["Team", "Client Meeting"],
    company: "Creative Agency",
    type: "expense",
    amount: 125.75,
  },
  {
    id: 4,
    date: "2024-01-10",
    description: "Software License - Adobe Creative Suite",
    category: "Software",
    tags: ["Subscriptions"],
    company: "Creative Agency",
    type: "expense",
    amount: 99.99,
  },
  {
    id: 5,
    date: "2024-01-08",
    description: "Freelance Payment - Design Work",
    category: "Consulting",
    tags: ["Project B"],
    company: "Tech Solutions Inc",
    type: "income",
    amount: 2500,
  },
  {
    id: 6,
    date: "2024-01-07",
    description: "Internet & Phone",
    category: "Utilities",
    tags: ["Monthly"],
    company: "Tech Solutions Inc",
    type: "expense",
    amount: 156.25,
  },
  {
    id: 7,
    date: "2024-01-05",
    description: "Client Payment - Retainer",
    category: "Consulting",
    tags: ["Recurring", "Client X"],
    company: "Creative Agency",
    type: "income",
    amount: 3000,
  },
  {
    id: 8,
    date: "2024-01-03",
    description: "Taxi/Uber Expenses",
    category: "Travel",
    tags: ["Business Trip"],
    company: "Tech Solutions Inc",
    type: "expense",
    amount: 87.45,
  },
];

export default function Transactions() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">(
    "all"
  );

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Expenses & Income
          </h1>
          <p className="text-muted-foreground">
            Track and manage all financial transactions.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
        >
          <Plus className="w-5 h-5" />
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-2">Total Income</p>
          <p className="text-3xl font-bold text-success">
            ${totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-2">Total Expenses</p>
          <p className="text-3xl font-bold text-destructive">
            ${totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <p className="text-sm text-muted-foreground mb-2">Net</p>
          <p
            className={`text-3xl font-bold ${
              totalIncome - totalExpenses >= 0
                ? "text-success"
                : "text-destructive"
            }`}
          >
            ${(totalIncome - totalExpenses).toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-muted-foreground" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="px-3 py-2 border border-border rounded-lg bg-card text-foreground hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Transactions</option>
            <option value="income">Income Only</option>
            <option value="expense">Expenses Only</option>
          </select>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-card text-foreground hover:bg-secondary transition-colors">
          <Download className="w-5 h-5" />
          <span>Export</span>
        </button>
      </div>

      {/* Transactions Table */}
      <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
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
                  Company
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Tags
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  Amount
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-border hover:bg-secondary/50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-foreground">
                    {transaction.date}
                  </td>
                  <td className="py-3 px-4 text-sm text-foreground">
                    {transaction.description}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {transaction.category}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {transaction.company}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex flex-wrap gap-1">
                      {transaction.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td
                    className={`py-3 px-4 text-sm font-medium text-right ${
                      transaction.type === "income"
                        ? "text-success"
                        : "text-destructive"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}$
                    {transaction.amount.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1 hover:bg-secondary rounded transition-colors">
                        <Edit2 className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-1 hover:bg-destructive/10 rounded transition-colors">
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-lg border border-border p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Add Transaction
            </h2>
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Type
                </label>
                <select className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Income</option>
                  <option>Expense</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Description
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter description"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Amount
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">
                  Category
                </label>
                <select className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Office Supplies</option>
                  <option>Travel</option>
                  <option>Meals & Entertainment</option>
                  <option>Software</option>
                  <option>Consulting</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-secondary transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
                >
                  Add Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
