import { NavLink } from "react-router";

import {
  LayoutDashboard,
  Megaphone,
  Users,
  Image as ImageIcon,
  Monitor,
  BarChart3,
  Settings,
} from "lucide-react";

const navigationItems = [
  { label: "Visão geral", icon: LayoutDashboard, path: "/" },
  { label: "Campanhas", icon: Megaphone, path: "/campanhas" },
  { label: "Anunciantes", icon: Users },
  {
    label: "Biblioteca de mídia",
    icon: ImageIcon,
    path: "/midia",
  },
  { label: "Dispositivos", icon: Monitor },
  { label: "Relatórios", icon: BarChart3 },
  { label: "Configurações", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo">V</span>

        <div>
          <strong>VelosAds</strong>
          <small>Publicidade em movimento</small>
        </div>
      </div>

      <nav className="sidebar__navigation" aria-label="Navegação principal">
        <span className="sidebar__section-title">MENU PRINCIPAL</span>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          if (item.path) {
            return (
              <NavLink
                key={item.label}
                to={item.path}
                end
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          }

          return (
            <div
              key={item.label}
              className="sidebar__link sidebar__link--disabled"
              aria-disabled="true"
              title="Funcionalidade em desenvolvimento"
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>

      <footer className="sidebar__footer">
        <strong>VelosAds</strong>
        <small>Versão 1.0.0</small>
      </footer>
    </aside>
  );
}

export default Sidebar;
