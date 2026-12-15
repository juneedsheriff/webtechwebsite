import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { taxiBooking } from "../ServicePages/data/products/taxiBooking";

const TaxiBookingPage: React.FC = () => <ServicePageTemplate data={taxiBooking} />;

export default TaxiBookingPage;
