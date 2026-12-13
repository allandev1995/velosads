import { Search } from "lucide-react";

const statusFilters = [
  { value: "all", label: "Todas" },
  { value: "active", label: "Ativas" },
  { value: "scheduled", label: "Agendadas" },
  { value: "finished", label: "Encerradas" },
  { value: "paused", label: "Pausadas" },
];

function CampaignFilters({
  search,
  onSearchChange,
  selectedStatus,
  onStatusChange,
}) {
  return (
    <section
      className="campaign-filters"
      aria-label="Pesquisa e filtros de campanhas"
    >
      <label className="campaign-filters__search">
        <Search size={18} aria-hidden="true" />

        <input
          type="search"
          placeholder="Buscar campanhas..."
          aria-label="Buscar por campanha ou anunciante"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <div
        className="campaign-filters__options"
        role="group"
        aria-label="Filtrar por situação"
      >
        {statusFilters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`campaign-filters__button ${
              selectedStatus === filter.value
                ? "campaign-filters__button--active"
                : ""
            }`}
            aria-pressed={selectedStatus === filter.value}
            onClick={() => onStatusChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CampaignFilters;
