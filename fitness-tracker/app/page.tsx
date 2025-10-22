'use client';

import { useState, useEffect } from 'react';
import { Client, ProgressEntry } from '@/types';
import { getClients, saveClient, deleteClient, getProgressEntries, saveProgressEntry, deleteProgressEntry } from '@/lib/storage';
import ClientCard from '@/components/ClientCard';
import ClientModal from '@/components/ClientModal';
import ClientDetail from '@/components/ClientDetail';

export default function Home() {
  const [clients, setClients] = useState<Client[]>([]);
  const [progressEntries, setProgressEntries] = useState<ProgressEntry[]>([]);
  const [showClientModal, setShowClientModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | undefined>();
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  useEffect(() => {
    setClients(getClients());
    setProgressEntries(getProgressEntries());
  }, []);

  const handleSaveClient = (client: Client) => {
    saveClient(client);
    setClients(getClients());
  };

  const handleDeleteClient = (id: string) => {
    if (confirm('Delete this client and all their progress data?')) {
      deleteClient(id);
      setClients(getClients());
      // Delete associated progress entries
      const entries = getProgressEntries(id);
      entries.forEach(entry => deleteProgressEntry(entry.id));
      setProgressEntries(getProgressEntries());
    }
  };

  const handleSaveProgress = (entry: ProgressEntry) => {
    saveProgressEntry(entry);
    setProgressEntries(getProgressEntries());
  };

  const handleDeleteProgress = (id: string) => {
    deleteProgressEntry(id);
    setProgressEntries(getProgressEntries());
  };

  if (selectedClient) {
    const clientEntries = progressEntries.filter(e => e.clientId === selectedClient.id);
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <ClientDetail
            client={selectedClient}
            entries={clientEntries}
            onBack={() => setSelectedClient(null)}
            onSaveProgress={handleSaveProgress}
            onDeleteProgress={handleDeleteProgress}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Fitness Progress Tracker</h1>
              <p className="text-gray-600 mt-1">Manage your clients and track their progress</p>
            </div>
            <button
              onClick={() => {
                setEditingClient(undefined);
                setShowClientModal(true);
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              + Add Client
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {clients.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🏋️</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">No Clients Yet</h2>
            <p className="text-gray-600 mb-6">Get started by adding your first client</p>
            <button
              onClick={() => setShowClientModal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
            >
              Add Your First Client
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Active Clients ({clients.filter(c => c.status === 'active').length})
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clients
                .filter(c => c.status === 'active')
                .map(client => (
                  <ClientCard
                    key={client.id}
                    client={client}
                    onSelect={setSelectedClient}
                    onDelete={handleDeleteClient}
                    onEdit={(client) => {
                      setEditingClient(client);
                      setShowClientModal(true);
                    }}
                  />
                ))}
            </div>

            {clients.filter(c => c.status === 'inactive').length > 0 && (
              <>
                <div className="mt-12 mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Inactive Clients ({clients.filter(c => c.status === 'inactive').length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clients
                    .filter(c => c.status === 'inactive')
                    .map(client => (
                      <ClientCard
                        key={client.id}
                        client={client}
                        onSelect={setSelectedClient}
                        onDelete={handleDeleteClient}
                        onEdit={(client) => {
                          setEditingClient(client);
                          setShowClientModal(true);
                        }}
                      />
                    ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <ClientModal
        isOpen={showClientModal}
        onClose={() => {
          setShowClientModal(false);
          setEditingClient(undefined);
        }}
        onSave={handleSaveClient}
        client={editingClient}
      />
    </div>
  );
}
