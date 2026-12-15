import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { onlineExam } from "../ServicePages/data/products/onlineExam";

const OnlineExamPage: React.FC = () => <ServicePageTemplate data={onlineExam} />;

export default OnlineExamPage;
