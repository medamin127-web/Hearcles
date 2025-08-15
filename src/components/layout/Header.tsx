import React from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./Style/Header.css";
import avatarImage from "../../assets/images/avatar1.png";
interface HeaderComponentProps {
  userName?: string;
  boutiqueName?: string;
  userImage?: string;
  onVendorClick?: () => void;
}

const HeaderComponent: React.FC<HeaderComponentProps> = ({
  userName = "Yosiane",
  boutiqueName = "Nom De La Boutique",
  userImage = avatarImage,
  onVendorClick,
}) => {
  return (
    <div className="header-container">
      {/* Left section - Welcome message with avatar */}
      <div className="header-left">
        <img
          src={userImage}
          alt={`${userName} avatar`}
          className="header-avatar"
        />
        <span className="header-welcome">Bienvenue {userName}</span>
      </div>

      {/* Right section - Boutique name and vendor button */}
      <div className="header-right">
        <a href="#" className="header-boutique-link">
          {boutiqueName}
        </a>
        <div onClick={onVendorClick} className="header-vendor-button">
          Espace vendeur
          <i className="pi pi-tag header-vendor-icon" />
        </div>
      </div>
    </div>
  );
};

export default HeaderComponent;
