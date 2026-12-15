import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { foodDelivery } from "../ServicePages/data/products/foodDelivery";

const FoodDeliveryPage: React.FC = () => <ServicePageTemplate data={foodDelivery} />;

export default FoodDeliveryPage;
