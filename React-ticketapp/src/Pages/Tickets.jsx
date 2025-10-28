import React, { useState, useEffect } from 'react';

export default function TicketManagement() {
  const STORAGE_KEY = 'ticketapp_tickets';

  const [tickets, setTickets] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('open');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    setTickets(stored);
  }, []);

  const createTicket = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title required';
    if (!status.trim()) newErrors.status = 'Status required';
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    const newTicket = {
      id: Date.now(),
      title,
      description,
      status,
      createdAt: new Date().toLocaleString(),
    };

    const updated = [...tickets, newTicket];
    setTickets(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setTitle('');
    setDescription('');
    setStatus('open');
    setShowModal(false);
    setErrors({});
  };

  const deleteTicket = (id) => {
    if (window.confirm('Delete this ticket?')) {
      const updated = tickets.filter(t => t.id !== id);
      setTickets(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="md:text-3xl font-bold text-gray-800">Ticket Management</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 hover:bg-blue-600 text-sm text-white font-semibold py-2 px-5 rounded-xl shadow-md transition"
        >
          + New Ticket
        </button>
      </div>

      {tickets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tickets.map(ticket => (
            <div key={ticket.id} className="bg-white p-5 rounded-2xl shadow-md border">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{ticket.title}</h2>
              <p className="text-gray-600 text-sm mb-3">{ticket.description || 'No description'}</p>
              <span
                className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                  ticket.status === 'open'
                    ? 'bg-green-100 text-green-600'
                    : ticket.status === 'in_progress'
                    ? 'bg-amber-100 text-amber-600'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {ticket.status}
              </span>
              <div className="text-xs text-gray-500 mt-3">Created: {ticket.createdAt}</div>
              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={() => deleteTicket(ticket.id)}
                  className="bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-20 text-sm">
          No tickets yet. Click <span className="font-semibold">"New Ticket"</span> to create one.
        </p>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-semibold mb-4">Create New Ticket</h2>
            <form onSubmit={createTicket} className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Title</label>
                <input
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  type="text"
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Enter ticket title"
                />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Enter ticket details"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-1">Status</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
                {errors.status && <p className="text-red-500 text-xs mt-1">{errors.status}</p>}
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
                >
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}