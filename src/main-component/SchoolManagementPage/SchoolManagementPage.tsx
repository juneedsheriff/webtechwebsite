import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { schoolManagement } from "../ServicePages/data/products/schoolManagement";

const SchoolManagementPage: React.FC = () => <ServicePageTemplate data={schoolManagement} />;

export default SchoolManagementPage;
