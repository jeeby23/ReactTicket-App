import React, { useState, useEffect } from "react";
import RecentTickets from "@/components/Dashboard/RecentTicketsTable";
import TicketModal from "@/components/Dashboard/TicketModal";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, open: 0, closed: 0 });
  const [recentTickets, setRecentTickets] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const updateStats = (tickets) => {
    setStats({
      total: tickets.length,
      open: tickets.filter((t) => t.status === "open").length,
      closed: tickets.filter((t) => t.status === "closed").length,
    });
  };

  const editTicket = (ticket) => {
    setEditing(ticket);
    setShowModal(true);
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setEditing(null);
  };

  const loadTickets = () => {
    const tickets = JSON.parse(localStorage.getItem("ticketapp_tickets") || "[]");
    setRecentTickets(tickets.slice(-5).reverse());
    updateStats(tickets);
  };

  const deleteTicket = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      let tickets = JSON.parse(localStorage.getItem("ticketapp_tickets") || "[]");
      tickets = tickets.filter((t) => t.id !== id);
      localStorage.setItem("ticketapp_tickets", JSON.stringify(tickets));
      loadTickets();
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  return (
    <main className="max-w-[1440px]">
      <div className="mx-auto min-h-screen bg-gray-50 p-4">
        <div className="space-y-8">
          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white flex flex-col justify-center items-center w-64 md:w-full p-6 rounded-xl shadow md:text-center">
              <h3 className="text-base sm:text-lg font-semibold text-gray-600">
                Total Tickets
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-blue-500">
                {stats.total}
              </p>
            </div>

            <div className="bg-white flex flex-col justify-center items-center w-64 md:w-full p-6 rounded-xl shadow md:text-center">
              <h3 className="text-base sm:text-lg font-semibold text-gray-600">
                Open Tickets
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-green-500">
                {stats.open}
              </p>
            </div>

            <div className="bg-white flex flex-col justify-center items-center w-64 md:w-full p-6 rounded-xl shadow md:text-center">
              <h3 className="text-base sm:text-lg font-semibold text-gray-600">
                Resolved
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-gray-500">
                {stats.closed}
              </p>
            </div>
          </div>

          {/* Quick Actions Section */}
          <div className="bg-white rounded-xl max-w-80 md:max-w-60 lg:max-w-screen shadow p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
                Quick Actions
              </h2>
              <div className="flex flex-wrap gap-3">
                {/* <button
                  onClick={openModal}
                  className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
                >
                  + New Ticket
                </button> */}
                <Link
                  to="/dashboard/tickets"
                  className="border border-gray-300 px-4 py-2 rounded-md text-gray-600 hover:bg-gray-100 transition"
                >
                  View all tickets
                </Link>
              </div>
            </div>

            {/* Recent Tickets Table */}
            <RecentTickets
              tickets={recentTickets}
              onEdit={editTicket}
              onDelete={deleteTicket}
            />
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <TicketModal
            editing={editing}
            onClose={closeModal}
            onSaved={() => {
              loadTickets();
              closeModal();
            }}
          />
        )}
      </div>
    </main>
  );
};

export default Dashboard;