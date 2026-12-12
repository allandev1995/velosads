import { connectedDevices } from "../../data/dashboardData.js";

function DevicesTable() {
  return (
    <section className="devices-table" aria-labelledby="devices-table-title">
      <header className="devices-table__header">
        <div>
          <h2 id="devices-table-title">Dispositivos conectados</h2>

          <p>Acompanhe os tablets da sua rede.</p>
        </div>
      </header>

      <div
        className="devices-table__scroll"
        role="region"
        aria-label="Tabela de dispositivos conectados"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Dispositivo</th>
              <th scope="col">Localização</th>
              <th scope="col">Último sinal</th>
              <th scope="col">Status</th>
            </tr>
          </thead>

          <tbody>
            {connectedDevices.map((device) => (
              <tr key={device.id}>
                <td>
                  <strong>{device.name}</strong>
                </td>

                <td>{device.location}</td>

                <td>{device.lastSignal}</td>

                <td>
                  <span
                    className={`devices-table__status devices-table__status--${device.status}`}
                  >
                    <span
                      className="devices-table__status-dot"
                      aria-hidden="true"
                    />

                    {device.statusLabel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DevicesTable;
