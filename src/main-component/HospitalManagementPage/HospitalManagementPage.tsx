import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { hospitalManagement } from "../ServicePages/data/products/hospitalManagement";

const HospitalManagementPage: React.FC = () => <ServicePageTemplate data={hospitalManagement} />;

export default HospitalManagementPage;
