import { createContext, useContext } from "react";

export const TicketContext = createContext({ openTickets: () => {} });

export const useTickets = () => useContext(TicketContext);