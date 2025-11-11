import MainLayout from "@/layouts/MainLayout";
import { Plus, Download, Calendar } from "lucide-react";

const reports = [
  {
    id: 1,
    name: "Year-End Financial Summary 2023",
    type: "Annual Report",
    company: "Tech Solutions Inc",
    generated: "2024-01-15",
  },
  {
    id: 2,
    name: "Q4 2023 Quarterly Report",
    type: "Quarterly Report",
    company: "Creative Agency",
    generated: "2024-01-10",
  },
  {
    id: 3,
    name: "Monthly P&L - December 2023",
    type: "Monthly Report",
    company: "Tech Solutions Inc",
    generated: "2024-01-05",
  },
];

export default function Reports() {
  return (
    <MainLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Reports</h1>
          <p className="text-muted-foreground">
            Generate and manage financial reports.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium">
          <Plus className="w-5 h-5" />
          <span>Generate Report</span>
        </button>
      </div>

      {/* Report Templates */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Report Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Income Statement",
              description: "Summary of revenues and expenses",
              icon: "📊",
            },
            {
              title: "Balance Sheet",
              description: "Assets, liabilities, and equity overview",
              icon: "💰",
            },
            {
              title: "Cash Flow",
              description: "Track cash movement over time",
              icon: "💳",
            },
            {
              title: "Tax Summary",
              description: "Prepare for tax filing",
              icon: "���",
            },
            {
              title: "Expense Analysis",
              description: "Detailed expense breakdown",
              icon: "📉",
            },
            {
              title: "Revenue Forecast",
              description: "Project future revenues",
              icon: "📈",
            },
          ].map((template, idx) => (
            <div
              key={idx}
              className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {template.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {template.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {template.description}
              </p>
              <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                Generate →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-card rounded-lg border border-border shadow-sm">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Recent Reports</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Report Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Type
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Company
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  Generated
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-border hover:bg-secondary/50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-foreground">
                    {report.name}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {report.type}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {report.company}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {report.generated}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                      <Download className="w-4 h-4" />
                      <span className="text-sm">Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="mt-8 bg-card rounded-lg border border-border p-6 shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-4">Scheduled Reports</h2>
        <p className="text-muted-foreground mb-4">
          Automatically generate reports on a schedule.
        </p>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-secondary transition-colors font-medium">
          <Calendar className="w-5 h-5" />
          <span>Schedule Report</span>
        </button>
      </div>
    </MainLayout>
  );
}
