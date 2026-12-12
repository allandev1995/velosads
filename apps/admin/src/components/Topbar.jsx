function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar__context">
        <span>Área administrativa</span>
        <h2>Painel de controle</h2>
      </div>

      <div className="topbar__profile">
        <div className="topbar__avatar" aria-label="Allan Veloso">
          AV
        </div>

        <div>
          <strong>Allan Veloso</strong>
          <small>Administrador</small>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
