import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

import CampaignForm from "../components/campaigns/CampaignForm.jsx";

function CampaignFormPage() {
  return (
    <main className="campaign-form-page">
      <header className="campaign-form-page__header">
        <Link to="/campanhas" className="campaign-form-page__back">
          <ArrowLeft size={18} aria-hidden="true" />
          Voltar para campanhas
        </Link>

        <p className="campaign-form-page__eyebrow">GESTÃO DE ANÚNCIOS</p>

        <h1>Nova campanha</h1>

        <p>
          Cadastre uma nova campanha publicitária para sua rede de dispositivos.
        </p>
      </header>

      <CampaignForm />
    </main>
  );
}

export default CampaignFormPage;
