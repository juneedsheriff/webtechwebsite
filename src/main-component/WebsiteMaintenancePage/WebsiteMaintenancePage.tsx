import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { websiteMaintenance } from "../ServicePages/data/websiteMaintenance";

const WebsiteMaintenancePage: React.FC = () => <ServicePageTemplate data={websiteMaintenance} />;

export default WebsiteMaintenancePage;
