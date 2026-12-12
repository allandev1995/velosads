import { recentCampaigns } from "../../data/dashboardData.js";

function RecentCampaigns() {
  return (
    <section
      className="recent-campaigns"
      aria-labelledby="recent-campaigns-title"
    >
      <header className="recent-campaigns__header">
        <div>
          <h2 id="recent-campaigns-title">Campanhas recentes</h2>

          <p>Acompanhe suas campanhas publicitárias.</p>
        </div>
      </header>

      <ul className="recent-campaigns__list">
        {recentCampaigns.map((campaign) => (
          <li className="recent-campaigns__item" key={campaign.id}>
            <div className="recent-campaigns__info">
              <h3>{campaign.name}</h3>

              <p>
                {campaign.period} · {campaign.deviceCount}{" "}
                {campaign.deviceCount === 1 ? "dispositivo" : "dispositivos"}
              </p>
            </div>

            <span
              className={`recent-campaigns__status recent-campaigns__status--${campaign.status}`}
            >
              {campaign.statusLabel}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RecentCampaigns;
