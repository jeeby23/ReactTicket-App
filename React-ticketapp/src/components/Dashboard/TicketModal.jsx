import React, { useState, useEffect } from 'react';

export default function TicketModal({ editing = null, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) {
      setForm({ ...editing });
    } else {
      setForm({ title: '', description: '', status: '' });
    }
  }, [editing]);

  const validateForm = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (!form.status.trim()) errs.status = 'Status is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const saveTicket = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    let tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]');

    if (editing) {
      const index = tickets.findIndex(t => t.id === editing.id);
      if (index !== -1) {
        tickets[index] = { ...tickets[index], ...form };
      }
    } else {
      tickets.push({
        id: Date.now(),
        ...form,
        createdAt: new Date().toISOString(),
      });
    }

    localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
    if (onSaved) onSaved();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          {editing ? 'Update Ticket' : 'Create New Ticket'}
        </h2>
        <form onSubmit={saveTicket} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Title</label>
            <input
              value={form.title}
              onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))}
              type="text"
              placeholder="Enter ticket title"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the issue..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Status</label>
            <select
              value={form.status}
              onChange={e => setForm(prev => ({ ...prev, status: e.target.value }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            >
              <option value="">Select status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            {errors.status && <p className="text-red-500 text-sm">{errors.status}</p>}
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}