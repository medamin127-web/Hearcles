import React, { useRef, useState, useContext, useEffect } from "react";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import { MenuItem } from "primereact/menuitem";
import "./Style/DropdownButton.css";

// Create a context to manage the active dropdown
const DropdownContext = React.createContext<{
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
}>({
  activeDropdown: null,
  setActiveDropdown: () => {},
});

// DropdownButtonProps interface
interface DropdownButtonProps {
  icon: string;
  buttonName: string;
  items: MenuItem[];
  id: string; // Unique ID for each dropdown
}

// DropdownButton component
const DropdownButton: React.FC<DropdownButtonProps> = ({
  icon,
  buttonName,
  items,
  id,
}) => {
  const menuRef = useRef<Menu>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { activeDropdown, setActiveDropdown } = useContext(DropdownContext);

  // Handle toggle menu
  const toggleMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (isOpen) {
      setIsOpen(false);
      setActiveDropdown(null);
      menuRef.current?.hide(event);
    } else {
      setActiveDropdown(id);
      setIsOpen(true);
      menuRef.current?.show(event);
    }
  };

  // Close menu when another dropdown is opened
  useEffect(() => {
    if (activeDropdown !== id && isOpen) {
      setIsOpen(false);
      const syntheticEvent = new Event("click") as unknown as React.MouseEvent;
      menuRef.current?.hide(syntheticEvent);
    } else if (activeDropdown === id && !isOpen) {
      setIsOpen(true);
    }
  }, [activeDropdown, id, isOpen]);

  // Handle clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        !document.querySelector(".p-menu")?.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveDropdown(null);
        // Create a synthetic event for hide method
        const syntheticEvent = new Event(
          "click"
        ) as unknown as React.MouseEvent;
        menuRef.current?.hide(syntheticEvent);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, setActiveDropdown]);

  // Handle menu hide
  const handleMenuHide = () => {
    setIsOpen(false);
    if (activeDropdown === id) {
      setActiveDropdown(null);
    }
  };

  return (
    <div className="dropdown-button-container" ref={buttonRef}>
      <Button
        icon={icon}
        label={buttonName}
        onClick={toggleMenu}
        className={`dropdown-button ${isOpen ? "active" : ""}`}
      >
        <i
          className={`pi pi-sort-down-fill dropdown-chevron ${isOpen ? "open" : ""}`}
        />
      </Button>
      <Menu
        model={items}
        popup
        ref={menuRef}
        onHide={handleMenuHide}
        className="dropdown-menu"
      />
    </div>
  );
};

// DropdownProvider to wrap the app or MenuBar
export const DropdownProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <DropdownContext.Provider value={{ activeDropdown, setActiveDropdown }}>
      {children}
    </DropdownContext.Provider>
  );
};

export default DropdownButton;
