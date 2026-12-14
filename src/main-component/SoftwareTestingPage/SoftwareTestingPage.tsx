import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { softwareTesting } from "../ServicePages/data/softwareTesting";

const SoftwareTestingPage: React.FC = () => <ServicePageTemplate data={softwareTesting} />;

export default SoftwareTestingPage;
