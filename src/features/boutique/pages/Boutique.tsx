import React, { useState } from "react";
import DarkNavbar from "../../../components/layout/DarkNavbar";
import Header from "../../../components/layout/Header";
import MenuBar from "../../../components/ui/Menu";
import Sidebar from "../../../components/layout/Sidebar";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import "../../../App.css";
import "../Style/Boutique.css";

interface AppProps {
  title?: string;
}

const Boutique: React.FC<AppProps> = ({ title = "Gérer la boutique" }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [shopName, setShopName] = useState("");
  const [, setSelectedColor] = useState("#ff6b6b");
  const [selectedSource, setSelectedSource] = useState(null);
  const [selectedPromotion, setSelectedPromotion] = useState(null);

  // Category data for the cards
  const categories = [
    {
      id: 1,
      name: "Catégorie",
      image: "/api/placeholder/80/80",
      selected: false,
    },
    {
      id: 2,
      name: "Catégorie",
      image: "/api/placeholder/80/80",
      selected: false,
    },
    {
      id: 3,
      name: "Catégorie",
      image: "/api/placeholder/80/80",
      selected: false,
    },
    {
      id: 4,
      name: "Catégorie",
      image: "/api/placeholder/80/80",
      selected: false,
    },
    {
      id: 5,
      name: "Catégorie",
      image: "/api/placeholder/80/80",
      selected: false,
    },
    {
      id: 6,
      name: "Catégorie",
      image: "/api/placeholder/80/80",
      selected: false,
    },
  ];

  const sourceOptions = [
    { label: "Sélectionnez une source de catégories", value: null },
    { label: "Catégories Heracles", value: "heracles" },
    { label: "Catégories de ma boutique", value: "boutique" },
  ];

  const promotionOptions = [
    { label: "Promotion", value: null },
    { label: "Promotion 1", value: "promo1" },
    { label: "Promotion 2", value: "promo2" },
  ];

  const menuItems = [
    {
      label: "Gérer la boutique",
      selected: true,
      command: () => console.log("Gérer la boutique clicked"),
    },
    {
      label: "Gérer les catégories de la boutique",
      command: () => console.log("Gérer les catégories clicked"),
    },
    {
      label: "Statistiques de la boutique",
      command: () => console.log("Statistiques clicked"),
    },
    {
      label: "Gérer mon abonnement",
      command: () => console.log("Gérer mon abonnement clicked"),
    },
    {
      label: "Accéder le mode vacance",
      command: () => console.log("Mode vacance clicked"),
    },
  ];

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <DarkNavbar />
      <div className="main-content">
        <div className="content-header">
          <Header />
          <MenuBar />
        </div>

        <div className="boutique-container">
          <Sidebar
            title="Tableau De Bord"
            subtitle="Ma boutique"
            menuItems={menuItems}
            isCollapsed={isCollapsed}
            onToggle={handleToggle}
          />

          <div
            className={`boutique-content ${isCollapsed ? "sidebar-collapsed" : "sidebar-expanded"}`}
          >
            <div className="content-wrapper">
              <h1 className="page-title">{title}</h1>

              {/* Photo de couverture section */}
              <div className="form-section">
                <h2 className="section-title">Photo de couverture</h2>
                <p className="section-description">
                  Mettez en valeur votre boutique avec une première impression.
                  Ajoutez plusieurs photos ou une vidéo pour présenter vos
                  produits, votre univers et vos valeurs.
                </p>
                <p className="section-note">
                  Ajoutez jusqu'à 5 images ou 1 vidéo d'une minute maximum.
                </p>

                <div className="upload-area">
                  <div className="upload-placeholder">
                    <i className="pi pi-image upload-icon"></i>
                    <p>Ajouter une photo ou vidéo de couverture</p>
                  </div>
                </div>
              </div>

              {/* Nom de la boutique section */}
              <div className="form-section">
                <h2 className="section-title">Nom de la boutique *</h2>
                <InputText
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="Nom de la boutique"
                  className="shop-name-input"
                />
              </div>

              {/* Barre d'informations section */}
              <div className="form-section">
                <h2 className="section-title">Barre d'informations</h2>
                <p className="section-description">
                  Personnalisez la couleur de la barre qui s'affichera en haut
                  de votre boutique.
                </p>

                <div className="color-options">
                  <div className="color-picker-wrapper">
                    <div
                      className="color-circle pink"
                      onClick={() => setSelectedColor("#FF88C3")}
                    ></div>
                    <div
                      className="color-circle red"
                      onClick={() => setSelectedColor("#EF4444")}
                    ></div>
                    <div
                      className="color-circle navy"
                      onClick={() => setSelectedColor("#0051D5")}
                    ></div>
                    <div
                      className="color-circle black"
                      onClick={() => setSelectedColor("#2c3e50")}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Articles à la une section */}
              <div className="form-section">
                <div className="checkbox-section">
                  <label htmlFor="articles-enabled" className="checkbox-label">
                    Articles à la une
                  </label>
                  <i className="pi pi-info-circle info-icon"></i>
                </div>

                <p className="section-description">
                  Choisissez parmi les catégories Heracles ou celles de votre
                  boutique, afin de mieux refléter votre activité et faciliter
                  la recherche des acheteurs.
                </p>

                {/* Source dropdown */}
                <div className="source-dropdown">
                  <Dropdown
                    value={selectedSource}
                    options={sourceOptions}
                    onChange={(e) => setSelectedSource(e.value)}
                    placeholder="Sélectionnez une source de catégories"
                    className="source-select"
                  />
                </div>

                {/* Category cards grid */}
                <div className="category-grid">
                  {categories.map((category) => (
                    <div key={category.id} className="category-card">
                      <div className="category-image">
                        <i className="pi pi-image category-icon"></i>
                        <span className="category-text">Ajouter une photo</span>
                      </div>
                      <div className="category-dropdown">
                        <Dropdown
                          value="Catégorie"
                          options={[
                            { label: "Catégorie", value: "Catégorie" },
                            {
                              label: "Autre catégorie",
                              value: "Autre catégorie",
                            },
                          ]}
                          onChange={() => {}}
                          className="category-select"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Utiliser une bannière marketing section */}
              <div className="form-section">
                <h2 className="section-title">
                  Utiliser une bannière marketing
                </h2>
                <p className="section-description">
                  Boostez la visibilité de vos promotions, produits à la une ou
                  catégories de boutique grâce à une bannière cliquable qui
                  capte l'attention des acheteurs.
                </p>

                {/* Destination selection */}
                <div className="destination-section">
                  <h3 className="destination-title">
                    Choisir une destination pour la bannière
                  </h3>

                  <div className="promotion-dropdown">
                    <Dropdown
                      value={selectedPromotion}
                      options={promotionOptions}
                      onChange={(e) => setSelectedPromotion(e.value)}
                      placeholder="Promotion"
                      className="promotion-select"
                    />
                  </div>

                  {/* Promotion selection area */}
                  <div className="promotion-selection-area">
                    <div className="promotion-placeholder">
                      <i className="pi pi-plus promotion-plus-icon"></i>
                      <p>Sélectionnez une promotion</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Boutique;
