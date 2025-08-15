import React, { useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dropdown } from "primereact/dropdown";
import { Checkbox, CheckboxChangeEvent } from "primereact/checkbox";
import { Menu } from "primereact/menu";
import { MenuItem } from "primereact/menuitem";
import image from "../../assets/images/shoes.png";
// Import your CSS styles here
import "./Style/ProductTable.css";

// You'll need to import your actual shoe image
// import Image from "../../assets/images/shoes.png";
const Image = image;

interface Product {
  id: string;
  selected: boolean;
  mainImage: string;
  title: string;
  price: number;
  stock: number;
  sold: number;
  favorites: number;
  boosted: string | number;
  views: number;
  startDate: string;
}

// Custom Pagination Component
const CustomPagination: React.FC<{
  first: number;
  rows: number;
  totalRecords: number;
  onPageChange: (event: { first: number; rows: number }) => void;
}> = ({ first, rows, totalRecords, onPageChange }) => {
  const [showPageDropdown, setShowPageDropdown] = useState(false);
  const pageDropdownRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(totalRecords / rows);
  const currentPage = Math.floor(first / rows) + 1;

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pageDropdownRef.current &&
        !pageDropdownRef.current.contains(event.target as Node)
      ) {
        setShowPageDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const goToPage = (page: number) => {
    const newFirst = (page - 1) * rows;
    onPageChange({ first: newFirst, rows });
    setShowPageDropdown(false);
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  return (
    <div className="custom-pagination">
      <div className="page-selector-container">
        <span className="page-label">Page</span>
        <div className="page-dropdown" ref={pageDropdownRef}>
          <button
            className={`page-dropdown-button ${showPageDropdown ? "open" : ""}`}
            onClick={() => setShowPageDropdown(!showPageDropdown)}
          >
            <span>{currentPage}</span>
            <i className="pi pi-chevron-down dropdown-arrow" />
          </button>
          {showPageDropdown && (
            <div className="page-dropdown-panel">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <div
                    key={page}
                    className={`page-dropdown-item ${page === currentPage ? "selected" : ""}`}
                    onClick={() => goToPage(page)}
                  >
                    {page}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
      <button
        className="nav-button"
        onClick={goToPrevious}
        disabled={currentPage === 1}
      >
        <i className="pi pi-chevron-left" />
      </button>

      <button
        className="nav-button"
        onClick={goToNext}
        disabled={currentPage === totalPages}
      >
        <i className="pi pi-chevron-right" />
      </button>
    </div>
  );
};

const TableComponent: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      selected: false,
      mainImage: Image,
      title: "Produit 1 - Belle montre en or",
      price: 199.99,
      stock: 15,
      sold: 5,
      favorites: 12,
      boosted: "Booster l'annonce",
      views: 245,
      startDate: "2023-05-15",
    },
    {
      id: "2",
      selected: false,
      mainImage: Image,
      title: "Produit 2 - Téléphone portable neuf",
      price: 599.99,
      stock: 8,
      sold: 22,
      favorites: 45,
      boosted: "15%",
      views: 589,
      startDate: "2023-04-22",
    },
    {
      id: "3",
      selected: false,
      mainImage: Image,
      title: "Produit 3 - Chaise design en bois",
      price: 129.5,
      stock: 3,
      sold: 7,
      favorites: 8,
      boosted: "Booster l'annonce",
      views: 112,
      startDate: "2023-06-01",
    },
    {
      id: "4",
      selected: false,
      mainImage: Image,
      title: "Produit 4 - Sac à main cuir véritable",
      price: 249.99,
      stock: 6,
      sold: 14,
      favorites: 23,
      boosted: "25%",
      views: 378,
      startDate: "2023-05-30",
    },
    {
      id: "5",
      selected: false,
      mainImage: Image,
      title: "Produit 5 - Paire de baskets limitée",
      price: 179.99,
      stock: 2,
      sold: 18,
      favorites: 31,
      boosted: "Booster l'annonce",
      views: 421,
      startDate: "2023-04-15",
    },
  ]);

  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [selectAll, setSelectAll] = useState(false);
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  // Add menu state and ref
  const menu = useRef<Menu>(null);
  const priceDropdownRef = useRef<HTMLDivElement>(null);

  const options = [
    "Modifier l'annonce",
    "Sponsoring",
    "Activer l'option d'offre directe",
    "Proposer une offre aux intéressés",
    "Afficher l'historique du trafic",
    "Mettre fin à l'annonce",
    "Partager l'annonce",
    "Notes privées sur les annonces",
    "Référence aux annonces",
  ];

  // Header dropdown menu items
  const headerMenuItems: MenuItem[] = [
    {
      label: "Activer l'option d'offre directe",
      command: () => console.log("Activer l'option d'offre directe"),
    },
    {
      label: "Proposer une offre aux intéressés",
      command: () => console.log("Proposer une offre aux intéressés"),
    },
    {
      label: "Mettre fin à l'annonce",
      command: () => console.log("Mettre fin à l'annonce"),
    },
    {
      label: "Notes privées sur les annonces",
      command: () => console.log("Notes privées sur les annonces"),
    },
    {
      label: "Référence aux annonces",
      command: () => console.log("Référence aux annonces"),
    },
  ];

  // Handle price dropdown toggle
  const togglePriceDropdown = () => {
    setShowPriceDropdown(!showPriceDropdown);
  };

  // Handle clicking outside price dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        priceDropdownRef.current &&
        !priceDropdownRef.current.contains(event.target as Node)
      ) {
        setShowPriceDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Get price display text
  const getPriceDisplayText = () => {
    if (priceMin && priceMax) {
      return `Prix : ${priceMin}€ - ${priceMax}€`;
    } else if (priceMin) {
      return `Prix : ${priceMin}€ - ∞`;
    } else if (priceMax) {
      return `Prix : 0€ - ${priceMax}€`;
    }
    return "Prix : 20.00€ - 60.00€";
  };

  const onPageChange = (event: { first: number; rows: number }) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const onSelectionChange = (e: CheckboxChangeEvent, product: Product) => {
    const updatedProducts = products.map((p) =>
      p.id === product.id ? { ...p, selected: e.checked || false } : p
    );
    setProducts(updatedProducts);

    // Update selectAll checkbox if all are selected or none
    const allSelected = updatedProducts.every((p) => p.selected);
    setSelectAll(allSelected);
  };

  const onSelectAllChange = (e: CheckboxChangeEvent) => {
    const checked = e.checked || false;
    setSelectAll(checked);
    setProducts(products.map((p) => ({ ...p, selected: checked })));
  };

  const optionsBodyTemplate = () => {
    return (
      <Dropdown
        options={options}
        placeholder="Modifier"
        className="table-dropdown"
        style={{ minWidth: "120px", width: "100%" }}
      />
    );
  };

  const imageBodyTemplate = (rowData: Product) => {
    return (
      <img
        src={rowData.mainImage}
        alt={rowData.title}
        className="product-image"
      />
    );
  };

  const priceBodyTemplate = (rowData: Product) => {
    return (
      <div className="price-cell">
        <span className="price-text">{rowData.price.toFixed(2)} €</span>
        <i
          className="pi pi-pencil edit-icon"
          onClick={() => console.log("Edit price for", rowData.id)}
        />
      </div>
    );
  };

  const boostedBodyTemplate = (rowData: Product) => {
    const isBoosted =
      typeof rowData.boosted === "string" && rowData.boosted.includes("%");

    if (isBoosted) {
      return <span className="boosted-percentage">{rowData.boosted}</span>;
    }

    return (
      <div
        className="boost-offer"
        onClick={() => console.log("Boosting", rowData.id)}
      >
        <span className="boost-text">Booster l'annonce</span>
        <i className="pi pi-chart-line boost-icon" />
      </div>
    );
  };

  const selectionHeaderTemplate = () => {
    return <Checkbox checked={selectAll} onChange={onSelectAllChange} />;
  };

  const selectionBodyTemplate = (rowData: Product) => {
    return (
      <Checkbox
        checked={rowData.selected}
        onChange={(e) => onSelectionChange(e, rowData)}
      />
    );
  };

  return (
    <div className="product-table-container">
      {/* Search and Filter Bar */}
      <div className="search-filter-bar">
        <div className="search-section">
          <div className="search-input-container">
            <input
              type="text"
              placeholder="Recherche de l'ID, du nom du produit..."
              className="search-input"
            />
            <i className="pi pi-search search-icon" />
          </div>
        </div>
        <div className="filter-section">
          <button className="filter-btn">
            <span>Filtre</span>
            <i className="pi pi-filter" />
          </button>
          <div className="dropdown-container">
            <Dropdown
              placeholder="Catégories"
              className="filter-dropdown categories-dropdown"
            />
            <i className="pi pi-chevron-down dropdown-arrow" />
          </div>
          <div
            className="dropdown-container price-dropdown-container"
            ref={priceDropdownRef}
          >
            <button
              className="price-dropdown-btn"
              onClick={togglePriceDropdown}
            >
              <span>{getPriceDisplayText()}</span>
              <i
                className={`pi pi-chevron-down dropdown-arrow ${showPriceDropdown ? "rotated" : ""}`}
              />
            </button>
            {showPriceDropdown && (
              <div className="price-dropdown-panel">
                <div className="price-inputs-header">
                  <span className="price-min-label">Prix min</span>
                  <span className="price-max-label">Prix max</span>
                </div>
                <div className="price-inputs-container">
                  <div className="price-input-group">
                    <input
                      type="text"
                      placeholder="Min"
                      value={priceMin}
                      onChange={(e) => setPriceMin(e.target.value)}
                      className="price-input"
                    />
                    <span className="currency-symbol">€</span>
                  </div>
                  <div className="price-input-group">
                    <input
                      type="text"
                      placeholder="Max"
                      value={priceMax}
                      onChange={(e) => setPriceMax(e.target.value)}
                      className="price-input"
                    />
                    <span className="currency-symbol">€</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="dropdown-container">
            <Dropdown
              placeholder="Annonces sponsorisées"
              className="filter-dropdown sponsored-dropdown"
            />
            <i className="pi pi-chevron-down dropdown-arrow" />
          </div>
        </div>
      </div>

      {/* Header section */}
      <div className="table-header">
        <div className="header-left">
          <div className="header-menu-container">
            <Menu
              model={headerMenuItems}
              popup
              ref={menu}
              className="header-dropdown-menu"
            />
            <button
              className="header-menu-button"
              onClick={(event) => menu.current?.toggle(event)}
              aria-label="Menu options"
            >
              <i className="pi pi-ellipsis-v" />
            </button>
          </div>
          <div className="header-stats">
            <div className="header-item">
              <span className="header-label">Annonces publiées :</span>
              <span className="header-value">1540</span>
            </div>
            <div className="header-item">
              <span className="header-label">Prix Total :</span>
              <span className="header-value">112500€</span>
            </div>
            <div className="header-item">
              <span className="header-label">Quantité total :</span>
              <span className="header-value">11000</span>
            </div>
            <div className="header-item">
              <span className="header-label">Rupture de stock :</span>
              <span className="header-value">89</span>
            </div>
          </div>
        </div>
        <div className="header-right">
          <button className="add-article-btn">
            <span>Ajouter un article</span>
            <i className="pi pi-plus" />
          </button>
        </div>
      </div>

      <DataTable
        value={products}
        showGridlines
        responsiveLayout="scroll"
        className="product-data-table"
      >
        <Column
          header={selectionHeaderTemplate}
          body={selectionBodyTemplate}
          style={{ width: "50px" }}
        />
        <Column
          header="Options"
          body={optionsBodyTemplate}
          style={{ width: "140px" }}
        />
        <Column
          header="Image principale"
          body={imageBodyTemplate}
          style={{ width: "100px" }}
        />
        <Column
          header="Titre de l'annonce"
          field="title"
          style={{ minWidth: "200px" }}
        />
        <Column
          header="Prix de vente"
          body={priceBodyTemplate}
          style={{ width: "120px" }}
        />
        <Column
          header="Stock disponible"
          field="stock"
          style={{ width: "80px" }}
        />
        <Column
          header="Articles vendus"
          field="sold"
          style={{ width: "80px" }}
        />
        <Column
          header="Ajouté aux favoris"
          field="favorites"
          style={{ width: "80px" }}
        />
        <Column
          header="Annonce boustée"
          body={boostedBodyTemplate}
          style={{ width: "140px" }}
        />
        <Column
          header="Vues (30 dernier jours)"
          field="views"
          style={{ width: "120px" }}
        />
        <Column
          header="Date de début"
          field="startDate"
          style={{ width: "100px" }}
        />
      </DataTable>

      <div className="table-footer">
        <div className="table-info">
          <span>
            {first + 1}-{Math.min(first + rows, products.length)} of{" "}
            {products.length}
          </span>
        </div>
        <CustomPagination
          first={first}
          rows={rows}
          totalRecords={products.length}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
};

export default TableComponent;
