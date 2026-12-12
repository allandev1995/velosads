import MetricCard from "../components/dashboard/MetricCard.jsx";
import PerformanceChart from "../components/dashboard/PerformanceChart.jsx";
import RecentCampaigns from "../components/dashboard/RecentCampaigns.jsx";
import DevicesTable from "../components/dashboard/DevicesTable.jsx";

import { dashboardMetrics } from "../data/dashboardData.js";

function DashboardPage() {
  return (
    <main className="dashboard-page">
      <header className="dashboard-page__header">
        <p className="dashboard-page__eyebrow">PAINEL ADMINISTRATIVO</p>

        <h1>Visão geral</h1>

        <p>
          Acompanhe o desempenho das campanhas e dos dispositivos conectados.
        </p>
      </header>

      {/* Indicadores principais */}
      <section
        className="dashboard-page__metrics"
        aria-label="Indicadores principais"
      >
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.id} {...metric} />
        ))}
      </section>

      {/* Gráfico e campanhas recentes */}
      <section
        className="dashboard-page__overview"
        aria-label="Desempenho e campanhas"
      >
        <PerformanceChart />
        <RecentCampaigns />
      </section>

      {/* Dispositivos conectados */}
      <DevicesTable />
    </main>
  );
}

export default DashboardPage;
