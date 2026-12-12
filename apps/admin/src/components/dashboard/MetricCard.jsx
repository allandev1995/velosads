function MetricCard({ title, value, description, icon: Icon, tone = "blue" }) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <div className="metric-card__content">
        <h2 className="metric-card__title">{title}</h2>

        <p className="metric-card__value">{value}</p>

        <span className="metric-card__description">{description}</span>
      </div>

      <div className="metric-card__icon">
        <Icon size={22} aria-hidden="true" />
      </div>
    </article>
  );
}

export default MetricCard;
