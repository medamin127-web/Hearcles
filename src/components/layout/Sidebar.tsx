import React from "react";
import "./Style/Sidebar.css";

interface MenuItem {
  label: string;
  icon?: string;
  command?: () => void;
  selected?: boolean;
}

interface SidebarProps {
  title?: string;
  subtitle?: string;
  menuItems?: MenuItem[];
  isCollapsed?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  title = "Tableau De Bord",
  subtitle = "Une annonceur",
  menuItems = [
    { label: "Annonce en cours" },
    { label: "Annonces programmées" },
    { label: "Annonces non publiés" },
    { label: "Annonce retirée", selected: true },
    { label: "Ajouter une marque" },
    { label: "Ajouter des produits" },
    { label: "Conditions de vente" },
  ],
  isCollapsed = false,
  onToggle = () => {},
}) => {
  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : "expanded"}`}>
      {/* Header */}
      <div className="sidebar-header">
        <div className="header-content">
          <div className="header-text">
            <h3 className="sidebar-title">{title}</h3>
            <p className="sidebar-subtitle">{subtitle}</p>
          </div>
          <div className="toggle-btn" onClick={onToggle}>
            <div className="hamburger-menu">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="sidebar-menu">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`menu-item ${item.selected ? "selected" : ""}`}
            onClick={item.command}
          >
            <span className="menu-text">{item.label}</span>
            {item.selected && <div className="selected-indicator"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
