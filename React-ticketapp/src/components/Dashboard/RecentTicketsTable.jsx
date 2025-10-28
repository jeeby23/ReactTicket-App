import React from "react";

export default function RecentTicketsTable({ tickets, onEdit, onDelete }) {
  const formatDate = (date) => new Date(date).toLocaleDateString();

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-3">Recent Tickets</h3>
      {tickets.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Title</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Priority</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Created</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800 font-medium">{ticket.title}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
                        ticket.status === "open"
                          ? "bg-green-100 text-green-700"
                          : ticket.status === "in_progress"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 capitalize">{ticket.priority || "normal"}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{formatDate(ticket.createdAt)}</td>
                  <td className="px-4 py-3 text-center flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(ticket)}
                      className="border text-amber-400 px-3 py-1 rounded-md hover:bg-yellow-500 hover:text-white transition"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => onDelete(ticket.id)}
                      className="bg-red-400 text-white px-3 py-1 rounded-md hover:bg-red-500 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500 text-sm">No recent tickets found.</p>
      )}
    </div>
  );
}