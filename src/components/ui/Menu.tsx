// Menu.tsx
import React from "react";
import DropdownButton, { DropdownProvider } from "../ui/DropdownButton";
import { MenuItem } from "primereact/menuitem";
import "./Style/Menu.css";

const MenuBar: React.FC = () => {
  // Example menu items for each dropdown
  const monCompteItems: MenuItem[] = [
    { label: "Favoris" },
    { label: "Suivis" },
    { label: "Mes badges" },
    { label: "Mes achats" },
    { label: "Mes coupons" },
    { label: "Mode vacances" },
  ];

  const mesAnnoncesItems: MenuItem[] = [
    { label: "Annonces en cours" },
    { label: "Annonces programmées" },
    { label: "Annonces non publiées" },
    { label: "Annonce retirée" },
    { label: "Statistiques" },
    { label: "Ajouter des produits" },
    { label: "Conditions de vente" },
  ];

  const mesVentesItems: MenuItem[] = [
    { label: "Commandes en cours" },
    { label: "Expédition en attente" },
    { label: "Commandes annulées" },
    { label: "Produits retournés" },
    { label: "Réclamations" },
  ];

  const maBoutiqueItems: MenuItem[] = [
    { label: "Gérer la boutique" },
    { label: "Gérer les catégories de la Boutique" },
    { label: "Statistiques de la boutique " },
    { label: "Gérer mon abonnement" },
    { label: "Activer le mode vacances" },
  ];

  const campagneItems: MenuItem[] = [
    { label: "Gérer mes campagnes" },
    { label: "Statistiques de campagne" },
    { label: "Créer une promotion" },
  ];

  const transactionsItems: MenuItem[] = [
    { label: "Paiements reçus" },
    { label: "Paiement en attente" },
    { label: "Historique des versements" },
    { label: "Rapports financiers" },
  ];

  const statistiquesItems: MenuItem[] = [
    { label: "Statut du vendeur" },
    { label: "Analyse des ventes" },
    { label: "Analyse de trafic" },
  ];

  return (
    <DropdownProvider>
      <div className="menu-bar">
        <DropdownButton
          id="mon-compte"
          icon="pi pi-user"
          buttonName="Mon compte"
          items={monCompteItems}
        />
        <DropdownButton
          id="mes-annonces"
          icon="pi pi-tags"
          buttonName="Mes annonces"
          items={mesAnnoncesItems}
        />
        <DropdownButton
          id="mes-ventes"
          icon="pi pi-shopping-bag"
          buttonName="Mes ventes"
          items={mesVentesItems}
        />
        <DropdownButton
          id="ma-boutique"
          icon="pi pi-shop"
          buttonName="Ma boutique"
          items={maBoutiqueItems}
        />
        <DropdownButton
          id="campagne"
          icon="pi pi-megaphone"
          buttonName="Campagne"
          items={campagneItems}
        />
        <DropdownButton
          id="transactions"
          icon="pi pi-credit-card"
          buttonName="Transactions"
          items={transactionsItems}
        />
        <DropdownButton
          id="statistiques"
          icon="pi pi-chart-line"
          buttonName="Statistiques"
          items={statistiquesItems}
        />
      </div>
    </DropdownProvider>
  );
};

export default MenuBar;
