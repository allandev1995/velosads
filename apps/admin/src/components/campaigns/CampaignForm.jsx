import { useState } from 'react'

function CampaignForm() {
  const [formData, setFormData] = useState({
    name: '',
    advertiser: '',
    description: '',
    startDate: '',
    endDate: '',
  })

  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))

    setFeedback({
      type: '',
      message: '',
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.advertiser.trim()
    ) {
      setFeedback({
        type: 'error',
        message: 'Preencha os campos obrigatórios.',
      })

      return
    }

    if (formData.endDate < formData.startDate) {
      setFeedback({
        type: 'error',
        message: 'A data de encerramento deve ser posterior à data de início.',
      })

      return
    }

    setFeedback({
      type: 'success',
      message: 'Informações validadas! O cadastro ainda não foi salvo.',
    })
  }

  return (
    <form
      className="campaign-form"
      onSubmit={handleSubmit}
    >
      <section className="campaign-form__section">
        <header className="campaign-form__section-header">
          <h2>Informações básicas</h2>

          <p>
            Identifique a campanha e seu anunciante.
          </p>
        </header>

        <div className="campaign-form__grid">
          <div className="campaign-form__field">
            <label htmlFor="campaign-name">
              Nome da campanha *
            </label>

            <input
              id="campaign-name"
              name="name"
              type="text"
              placeholder="Ex: Promoção de verão"
              value={formData.name}
              onChange={handleChange}
              maxLength={80}
              required
            />
          </div>

          <div className="campaign-form__field">
            <label htmlFor="campaign-advertiser">
              Anunciante *
            </label>

            <input
              id="campaign-advertiser"
              name="advertiser"
              type="text"
              placeholder="Nome do estabelecimento"
              value={formData.advertiser}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campaign-form__field campaign-form__field--full">
            <label htmlFor="campaign-description">
              Descrição
            </label>

            <textarea
              id="campaign-description"
              name="description"
              placeholder="Descreva brevemente a campanha..."
              value={formData.description}
              onChange={handleChange}
              rows={4}
            />
          </div>
        </div>
      </section>

      <section className="campaign-form__section">
        <header className="campaign-form__section-header">
          <h2>Período de veiculação</h2>

          <p>
            Defina quando os anúncios poderão ser exibidos.
          </p>
        </header>

        <div className="campaign-form__grid">
          <div className="campaign-form__field">
            <label htmlFor="campaign-start">
              Data de início *
            </label>

            <input
              id="campaign-start"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="campaign-form__field">
            <label htmlFor="campaign-end">
              Data de encerramento *
            </label>

            <input
              id="campaign-end"
              name="endDate"
              type="date"
              min={formData.startDate || undefined}
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </section>

      {feedback.message && (
        <p
          className={`campaign-form__feedback campaign-form__feedback--${feedback.type}`}
          role="status"
          aria-live="polite"
        >
          {feedback.message}
        </p>
      )}

      <footer className="campaign-form__actions">
        <button type="submit">
          Validar informações
        </button>
      </footer>
    </form>
  )
}

export default CampaignForm