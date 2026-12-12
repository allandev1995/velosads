import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { weeklyPlays } from "../../data/dashboardData.js";

function PerformanceChart() {
  return (
    <section
      className="performance-chart"
      aria-labelledby="performance-chart-title"
    >
      <header className="performance-chart__header">
        <div>
          <h2 id="performance-chart-title">Reproduções ao longo da semana</h2>

          <p>Acompanhe o desempenho dos anúncios.</p>
        </div>

        <span className="performance-chart__period">Últimos 7 dias</span>
      </header>

      <div className="performance-chart__canvas">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyPlays}
            margin={{
              top: 12,
              right: 8,
              left: 8,
              bottom: 0,
            }}
          >
            <CartesianGrid
              vertical={false}
              stroke="#E0E5ED"
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#66768C", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#66768C", fontSize: 11 }}
              width={56}
              tickFormatter={(value) => Number(value).toLocaleString("pt-BR")}
            />

            <Tooltip
              cursor={{ fill: "rgba(41, 99, 232, 0.05)" }}
              formatter={(value) => [
                `${Number(value).toLocaleString("pt-BR")} reproduções`,
                "Total",
              ]}
            />

            <Bar
              dataKey="plays"
              fill="#2963E8"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default PerformanceChart;
