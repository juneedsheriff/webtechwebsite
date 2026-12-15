import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { groceryDelivery } from "../ServicePages/data/products/groceryDelivery";

const GroceryDeliveryPage: React.FC = () => <ServicePageTemplate data={groceryDelivery} />;

export default GroceryDeliveryPage;
