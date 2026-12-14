import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { dataAnalytics } from "../ServicePages/data/dataAnalytics";

const DataAnalyticsPage: React.FC = () => <ServicePageTemplate data={dataAnalytics} />;

export default DataAnalyticsPage;
