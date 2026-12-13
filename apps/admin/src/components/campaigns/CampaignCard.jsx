import { CalendarDays, Monitor } from "lucide-react";

import CampaignStatus from "./CampaignStatus.jsx";

function CampaignCard({
  name,
  advertiser,
  period,
  devices,
  status,
  statusLabel,
}) {
  return (
    <article className="campaign-card">
      <header className="campaign-card__header">
        <div>
          <span className="campaign-card__advertiser">{advertiser}</span>

          <h2>{name}</h2>
        </div>

        <CampaignStatus status={status} label={statusLabel} />
      </header>

      <div className="campaign-card__details">
        <div>
          <CalendarDays size={16} aria-hidden="true" />
          <span>{period}</span>
        </div>

        <div>
          <Monitor size={16} aria-hidden="true" />
          <span>
            {devices} {devices === 1 ? "dispositivo" : "dispositivos"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default CampaignCard;
