'use client';

import { Client } from '@/types';
import { useState } from 'react';

interface ClientCardProps {
  client: Client;
  onSelect: (client: Client) => void;
  onDelete: (id: string) => void;
  onEdit: (client: Client) => void;
}

export default function ClientCard({ client, onSelect, onDelete, onEdit }: ClientCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer relative"
      onClick={() => onSelect(client)}
    >
      <div className="absolute top-4 right-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="text-gray-500 hover:text-gray-700"
        >
          ⋮
        </button>
        {showMenu && (
          <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg z-10 border">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(client);
                setShowMenu(false);
              }}
              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(client.id);
                setShowMenu(false);
              }}
              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
          {client.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{client.name}</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${
            client.status === 'active'
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-700'
          }`}>
            {client.status}
          </span>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <p><strong>Email:</strong> {client.email}</p>
        {client.phone && <p><strong>Phone:</strong> {client.phone}</p>}
        <p><strong>Goal:</strong> {client.goal}</p>
        <p><strong>Start Date:</strong> {new Date(client.startDate).toLocaleDateString()}</p>
      </div>
    </div>
  );
}
