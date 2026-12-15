import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { hrm } from "../ServicePages/data/products/hrm";

const HrmPage: React.FC = () => <ServicePageTemplate data={hrm} />;

export default HrmPage;
