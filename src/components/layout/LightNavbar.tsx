import React from "react";
import { Toolbar } from "primereact/toolbar";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Badge } from "primereact/badge";
import { Menu } from "primereact/menu";
import { MenuItem } from "primereact/menuitem";
import "./Style/NavbarLight.css";

interface NavbarLightProps {
  onSearch?: (query: string) => void;
  onNotificationClick?: () => void;
  onMessagesClick?: () => void;
  onCartClick?: () => void;
  onHeadsetClick?: () => void;
  onLanguageChange?: (language: "fr" | "en") => void;
  notificationCount?: number;
  messageCount?: number;
  cartCount?: number;
  currentLanguage?: "fr" | "en";
}

const NavbarLight: React.FC<NavbarLightProps> = ({
  onSearch,
  onNotificationClick,
  onMessagesClick,
  onCartClick,
  onLanguageChange,
  onHeadsetClick,
  notificationCount = 0,
  messageCount = 0,
  cartCount = 0,
  currentLanguage = "fr",
}) => {
  const [searchValue, setSearchValue] = React.useState("");
  const menuRef = React.useRef<Menu>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    onSearch?.(e.target.value);
  };

  const flags = {
    fr: {
      svg: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAyNCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgiIGhlaWdodD0iMTgiIGZpbGw9IiMwMDIzOTUiLz4KPHJlY3QgeD0iOCIgd2lkdGg9IjgiIGhlaWdodD0iMTgiIGZpbGw9IndoaXRlIi8+CjxyZWN0IHg9IjE2IiB3aWR0aD0iOCIgaGVpZ2h0PSIxOCIgZmlsbD0iI0VEMjkzOSIvPgo8L3N2Zz4K",
      label: "Français",
    },
    en: {
      svg: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDM2IDMwIj4KPHJlY3Qgd2lkdGg9IjM2IiBoZWlnaHQ9IjMwIiBmaWxsPSIjMDAyNDdkIi8+PHBhdGggZD0iTTAgMGwzNiAzME0zNiAwTDAgMzAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNiIvPjxwYXRoIGQ9Ik0wIDBsMzYgMzBNMzYgMEwwIDMwIiBzdHJva2U9IiNmZjAwMDAiIHN0cm9rZS13aWR0aD0iNCIvPjxwYXRoIGQ9Ik0xOCAwdjMwTTAgMTVoMzYiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNiIvPjxwYXRoIGQ9Ik0xOCAwdjMwTTAgMTVoMzYiIHN0cm9rZT0iI2ZmMDAwMCIgc3Ryb2tlLXdpZHRoPSI0Ii8+PC9zdmc+",
      label: "English",
    },
  };

  const languageMenuItems: MenuItem[] = [
    {
      label: flags.fr.label,
      icon: () => (
        <img src={flags.fr.svg} alt="French" className="menu-flag-icon" />
      ),
      command: () => onLanguageChange?.("fr"),
    },
    {
      label: flags.en.label,
      icon: () => (
        <img src={flags.en.svg} alt="English" className="menu-flag-icon" />
      ),
      command: () => onLanguageChange?.("en"),
    },
  ];

  const showLanguageMenu = (event: React.MouseEvent) => {
    menuRef.current?.toggle(event);
  };

  const startContent = (
    <div className="navbar-brand">
      <span className="brand-text">Heracles Business</span>
    </div>
  );

  const centerContent = (
    <div className="navbar-search">
      <span className="p-input-icon-right">
        <i className="pi pi-search" />
        <InputText
          value={searchValue}
          onChange={handleSearchChange}
          placeholder={
            currentLanguage === "fr"
              ? "Que recherchez-vous ?"
              : "What are you looking for?"
          }
          className="search-input"
        />
      </span>
    </div>
  );

  const endContent = (
    <div className="navbar-actions">
      {/* Language Selector */}
      <div className="flag-container" onClick={showLanguageMenu}>
        <img
          src={flags[currentLanguage].svg}
          alt={flags[currentLanguage].label}
          className="flag-icon"
        />
        <i className="pi pi-chevron-down flag-dropdown" />
      </div>
      <Menu
        ref={menuRef}
        model={languageMenuItems}
        popup
        className="language-menu"
      />

      {/* Headset */}
      <Button
        icon="pi pi-headphones"
        className="p-button-text navbar-icon-btn"
        onClick={onHeadsetClick}
      ></Button>

      {/* Messages */}
      <Button
        icon="pi pi-envelope"
        className="p-button-text navbar-icon-btn"
        onClick={onMessagesClick}
      >
        {messageCount > 0 && (
          <Badge
            value={messageCount}
            severity="danger"
            className="notification-badge"
          />
        )}
      </Button>

      {/* Notifications */}
      <Button
        icon="pi pi-bell"
        className="p-button-text navbar-icon-btn"
        onClick={onNotificationClick}
      >
        {notificationCount > 0 && (
          <Badge
            value={notificationCount}
            severity="danger"
            className="notification-badge"
          />
        )}
      </Button>

      {/* Cart */}
      <Button
        icon="pi pi-shopping-cart"
        className="p-button-text navbar-icon-btn"
        onClick={onCartClick}
      >
        {cartCount > 0 && (
          <Badge
            value={cartCount}
            severity="info"
            className="notification-badge"
          />
        )}
      </Button>
    </div>
  );

  return (
    <div className="navbar-light-container">
      <Toolbar
        start={startContent}
        center={centerContent}
        end={endContent}
        className="navbar-light"
      />
    </div>
  );
};

export default NavbarLight;
