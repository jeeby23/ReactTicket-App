import React from 'react';

export default function ToastModal({ title = 'Are you sure you want to logout?', onConfirm, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6 text-center">
        <h1 className="text-lg font-semibold text-gray-800 mb-6">{title}</h1>

        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-red-600 text-white px-5 py-2 rounded-md hover:bg-red-700 transition w-24"
          >
            Yes
          </button>
          <button
            onClick={onClose}
            className="border border-gray-300 text-gray-800 px-5 py-2 rounded-md hover:bg-gray-100 transition w-24"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}