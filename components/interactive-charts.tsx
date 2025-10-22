"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const projectData = [
  { month: "Jan", completed: 4, inProgress: 2 },
  { month: "Feb", completed: 6, inProgress: 3 },
  { month: "Mar", completed: 8, inProgress: 2 },
  { month: "Apr", completed: 10, inProgress: 4 },
  { month: "May", completed: 12, inProgress: 3 },
  { month: "Jun", completed: 15, inProgress: 2 },
]

const clientSatisfaction = [
  { name: "Excellent", value: 65 },
  { name: "Good", value: 25 },
  { name: "Average", value: 8 },
  { name: "Poor", value: 2 },
]

const COLORS = ["#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6"]

export default function InteractiveCharts() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      ref={ref}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${isVisible ? "scroll-fade-in" : ""}`}
      style={{ animationDelay: isVisible ? "0s" : undefined }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Performance Metrics</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Real-time insights into our project delivery and client satisfaction
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Projects Chart */}
          <div className="bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-8 hover:border-accent/50 transition-all">
            <h3 className="text-xl font-bold text-foreground mb-6">Projects Delivered</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.2)" />
                <XAxis dataKey="month" stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis stroke="rgba(148, 163, 184, 0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.8)",
                    border: "1px solid rgba(6, 182, 212, 0.3)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="completed" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                <Bar dataKey="inProgress" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Satisfaction Chart */}
          <div className="bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-8 hover:border-accent/50 transition-all">
            <h3 className="text-xl font-bold text-foreground mb-6">Client Satisfaction</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={clientSatisfaction}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {clientSatisfaction.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.8)",
                    border: "1px solid rgba(6, 182, 212, 0.3)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
