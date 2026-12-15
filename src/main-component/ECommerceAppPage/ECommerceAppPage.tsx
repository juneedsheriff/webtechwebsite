import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { eCommerceApp } from "../ServicePages/data/products/eCommerceApp";

const ECommerceAppPage: React.FC = () => <ServicePageTemplate data={eCommerceApp} />;

export default ECommerceAppPage;
