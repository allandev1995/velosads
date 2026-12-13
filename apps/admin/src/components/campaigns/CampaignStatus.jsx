function CampaignStatus({ status, label }) {
  return (
    <span className={`campaign-status campaign-status--${status}`}>
      {label}
    </span>
  );
}

export default CampaignStatus;
