import React from "react";
import ServicePageTemplate from "../ServicePages/ServicePageTemplate";
import { chatBot } from "../ServicePages/data/chatBot";

const ChatBotPage: React.FC = () => <ServicePageTemplate data={chatBot} />;

export default ChatBotPage;
