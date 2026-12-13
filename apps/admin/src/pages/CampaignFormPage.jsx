import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

function CampaignFormPage() {
  return (
    <main className="campaign-form-page">
      <header className="campaign-form-page__header">
        <Link to="/campanhas" className="campaign-form-page__back">
          <ArrowLeft size={18} />
          Voltar para campanhas
        </Link>

        <p className="campaign-form-page__eyebrow">GESTÃO DE ANÚNCIOS</p>

        <h1>Nova campanha</h1>

        <p>
          Cadastre uma nova campanha publicitária para sua rede de dispositivos.
        </p>
      </header>

      <section
        className="campaign-form-page__content"
        aria-label="Cadastro de campanha"
      >
        <h2>Informações da campanha</h2>

        <p>
          Nesta etapa vamos desenvolver os campos de cadastro, programação e
          mídia.
        </p>
      </section>
    </main>
  );
}

export default CampaignFormPage;
