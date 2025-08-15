import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./Style/PricingCard.css";

interface PricingCardProps {
  title: string;
  price: string;
  currency?: string;
  period?: string;
  description: string;
  features: string[];
  buttonText?: string;
  onButtonClick?: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  currency = "€",
  period = "/mois",
  description,
  features,
  buttonText = "Inscrire",
  onButtonClick,
}) => {
  const cardHeader = (
    <div className="pricing-card-header">
      <h2 className="pricing-card-title">{title}</h2>
      <div className="pricing-card-price">
        {price}
        {currency}
        <span className="pricing-card-price-suffix">{period}</span>
      </div>
    </div>
  );

  const cardContent = (
    <div>
      <p className="pricing-card-description">{description}</p>

      <div className="pricing-card-features">
        {features.map((feature, index) => (
          <div key={index} className="pricing-card-feature">
            <i className="pi pi-check-circle pricing-card-feature-icon"></i>
            {feature}
          </div>
        ))}
      </div>

      <Button
        label={buttonText}
        className="p-button-raised pricing-card-button"
        onClick={onButtonClick}
      />
    </div>
  );

  return (
    <div className="pricing-card-container">
      <Card header={cardHeader} className="pricing-card">
        {cardContent}
      </Card>
    </div>
  );
};

export default PricingCard;
