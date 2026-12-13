import { useState } from "react";

import CampaignCard from "../components/campaigns/CampaignCard.jsx";
import CampaignFilters from "../components/campaigns/CampaignFilters.jsx";
import { Link } from "react-router";
import { Plus } from "lucide-react";

import { campaignsData } from "../data/campaignsData.js";

function CampaignsPage() {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");

  const filteredCampaigns = campaignsData.filter((campaign) => {
    const searchableText =
      `${campaign.name} ${campaign.advertiser}`.toLocaleLowerCase("pt-BR");

    const matchesSearch = searchableText.includes(normalizedSearch);

    const matchesStatus =
      selectedStatus === "all" || campaign.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const statusTitles = {
    all: "Todas as campanhas",
    active: "Campanhas ativas",
    scheduled: "Campanhas agendadas",
    paused: "Campanhas pausadas",
    finished: "Campanhas encerradas",
  };

  return (
    <main className="campaigns-page">
      <header className="campaigns-page__header">
        <div>
          <p className="campaigns-page__eyebrow">GESTÃO DE ANÚNCIOS</p>

          <h1>Campanhas</h1>

          <p>
            Gerencie seus anúncios, programe exibições e acompanhe suas
            campanhas publicitárias.
          </p>
        </div>

        <Link to="/campanhas/nova" className="campaigns-page__create-button">
          <Plus size={18} />
          Nova campanha
        </Link>
      </header>

      <CampaignFilters
        search={search}
        onSearchChange={setSearch}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
      />

      <section aria-labelledby="campaigns-list-title">
        <header className="campaigns-page__list-header">
          <h2 id="campaigns-list-title">{statusTitles[selectedStatus]}</h2>

          <span>
            {filteredCampaigns.length}{" "}
            {filteredCampaigns.length === 1
              ? "campanha encontrada"
              : "campanhas encontradas"}
          </span>
        </header>

        <div className="campaigns-page__grid">
          {filteredCampaigns.length > 0 ? (
            filteredCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} {...campaign} />
            ))
          ) : (
            <p className="campaigns-page__empty">
              Nenhuma campanha encontrada. Tente alterar sua pesquisa ou filtro.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default CampaignsPage;
