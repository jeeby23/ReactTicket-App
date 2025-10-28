import React, { createContext, useContext, useEffect, useState } from "react";

const SESSION_KEY = "ticketapp_session";
const TICKETS_KEY = "ticketapp_tickets";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [toasts, setToasts] = useState([]);

  //  Load initial state
  useEffect(() => {
    const s = localStorage.getItem(SESSION_KEY);
    if (s) {
      try {
        setUser(JSON.parse(s).user);
      } catch {
        setUser(null);
      }
    }

    const t = localStorage.getItem(TICKETS_KEY);
    if (t) {
      try {
        setTickets(JSON.parse(t));
      } catch {
        setTickets([]);
      }
    } else {
      const defaultTickets = [
        { id: 1, title: "Sample: Login bug", description: "Cannot login on mobile", status: "open" },
        { id: 2, title: "Export feature", description: "Add CSV export", status: "in_progress" },
        { id: 3, title: "UI tweak", description: "Spacing adjustments", status: "closed" },
      ];
      setTickets(defaultTickets);
      localStorage.setItem(TICKETS_KEY, JSON.stringify(defaultTickets));
    }
  }, []);

  const persistSession = (payload) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    setUser(payload.user);
  };

  const clearSession = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const persistTickets = (newTickets) => {
    localStorage.setItem(TICKETS_KEY, JSON.stringify(newTickets));
    setTickets(newTickets);
  };

  const createTicket = (ticket) => {
    const newTicket = { ...ticket, id: Date.now() };
    const updated = [newTicket, ...tickets];
    persistTickets(updated);
  };

  const updateTicket = (updatedTicket) => {
    const updated = tickets.map((t) => (t.id === updatedTicket.id ? updatedTicket : t));
    persistTickets(updated);
  };

  const deleteTicket = (id) => {
    const updated = tickets.filter((t) => t.id !== id);
    persistTickets(updated);
  };

  const pushToast = (message, type = "info", timeout = 3500) => {
    const id = Date.now() + Math.random();
    const newToast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, timeout);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        tickets,
        toasts,
        persistSession,
        clearSession,
        createTicket,
        updateTicket,
        deleteTicket,
        pushToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);