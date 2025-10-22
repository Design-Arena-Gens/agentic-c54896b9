'use client';

import { Client, ProgressEntry } from '@/types';
import { useState } from 'react';
import ProgressChart from './ProgressChart';
import ProgressModal from './ProgressModal';

interface ClientDetailProps {
  client: Client;
  entries: ProgressEntry[];
  onBack: () => void;
  onSaveProgress: (entry: ProgressEntry) => void;
  onDeleteProgress: (id: string) => void;
}

export default function ClientDetail({ client, entries, onBack, onSaveProgress, onDeleteProgress }: ClientDetailProps) {
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ProgressEntry | undefined>();
  const [selectedMetric, setSelectedMetric] = useState<'weight' | 'bodyFat' | 'chest' | 'waist' | 'hips'>('weight');

  const sortedEntries = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const latestEntry = sortedEntries[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="px-4 py-2 border rounded-md hover:bg-gray-50"
        >
          ← Back
        </button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{client.name}</h1>
          <p className="text-gray-600">{client.goal}</p>
        </div>
        <button
          onClick={() => {
            setEditingEntry(undefined);
            setShowProgressModal(true);
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          + Add Progress
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Latest Weight</div>
          <div className="text-2xl font-bold">{latestEntry?.weight ? `${latestEntry.weight} lbs` : 'N/A'}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Latest Body Fat</div>
          <div className="text-2xl font-bold">{latestEntry?.bodyFat ? `${latestEntry.bodyFat}%` : 'N/A'}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Total Entries</div>
          <div className="text-2xl font-bold">{entries.length}</div>
        </div>
      </div>

      <div>
        <div className="flex gap-2 mb-4">
          {(['weight', 'bodyFat', 'chest', 'waist', 'hips'] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-4 py-2 rounded-md capitalize ${
                selectedMetric === metric
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {metric === 'bodyFat' ? 'Body Fat' : metric}
            </button>
          ))}
        </div>
        <ProgressChart entries={entries} metric={selectedMetric} />
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold">Progress History</h2>
        </div>
        <div className="divide-y">
          {sortedEntries.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No progress entries yet. Add one to get started!
            </div>
          ) : (
            sortedEntries.map((entry) => (
              <div key={entry.id} className="p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-medium">{new Date(entry.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-sm">
                      {entry.weight && (
                        <div>
                          <span className="text-gray-600">Weight:</span> {entry.weight} lbs
                        </div>
                      )}
                      {entry.bodyFat && (
                        <div>
                          <span className="text-gray-600">Body Fat:</span> {entry.bodyFat}%
                        </div>
                      )}
                      {entry.workoutsCompleted !== undefined && (
                        <div>
                          <span className="text-gray-600">Workouts:</span> {entry.workoutsCompleted}
                        </div>
                      )}
                      {entry.nutritionScore !== undefined && (
                        <div>
                          <span className="text-gray-600">Nutrition:</span> {entry.nutritionScore}/10
                        </div>
                      )}
                    </div>
                    {entry.measurements && Object.values(entry.measurements).some(v => v) && (
                      <div className="mt-2 text-sm text-gray-600">
                        <span className="font-medium">Measurements:</span>{' '}
                        {entry.measurements.chest && `Chest: ${entry.measurements.chest}" `}
                        {entry.measurements.waist && `Waist: ${entry.measurements.waist}" `}
                        {entry.measurements.hips && `Hips: ${entry.measurements.hips}" `}
                        {entry.measurements.arms && `Arms: ${entry.measurements.arms}" `}
                        {entry.measurements.thighs && `Thighs: ${entry.measurements.thighs}"`}
                      </div>
                    )}
                    {entry.notes && (
                      <div className="mt-2 text-sm text-gray-600 italic">
                        {entry.notes}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => {
                        setEditingEntry(entry);
                        setShowProgressModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Delete this progress entry?')) {
                          onDeleteProgress(entry.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ProgressModal
        isOpen={showProgressModal}
        onClose={() => {
          setShowProgressModal(false);
          setEditingEntry(undefined);
        }}
        onSave={onSaveProgress}
        clientId={client.id}
        entry={editingEntry}
      />
    </div>
  );
}
