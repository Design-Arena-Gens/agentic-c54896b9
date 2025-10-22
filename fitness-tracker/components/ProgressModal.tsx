'use client';

import { ProgressEntry } from '@/types';
import { useState, useEffect } from 'react';

interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: ProgressEntry) => void;
  clientId: string;
  entry?: ProgressEntry;
}

export default function ProgressModal({ isOpen, onClose, onSave, clientId, entry }: ProgressModalProps) {
  const [formData, setFormData] = useState<Partial<ProgressEntry>>({
    date: new Date().toISOString().split('T')[0],
    weight: undefined,
    bodyFat: undefined,
    measurements: {},
    notes: '',
    workoutsCompleted: undefined,
    nutritionScore: undefined,
  });

  useEffect(() => {
    if (entry) {
      setFormData(entry);
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        weight: undefined,
        bodyFat: undefined,
        measurements: {},
        notes: '',
        workoutsCompleted: undefined,
        nutritionScore: undefined,
      });
    }
  }, [entry, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: ProgressEntry = {
      id: entry?.id || Date.now().toString(),
      clientId,
      date: formData.date!,
      weight: formData.weight,
      bodyFat: formData.bodyFat,
      measurements: formData.measurements,
      notes: formData.notes,
      workoutsCompleted: formData.workoutsCompleted,
      nutritionScore: formData.nutritionScore,
    };
    onSave(newEntry);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 my-8">
        <h2 className="text-2xl font-bold mb-4">{entry ? 'Edit Progress' : 'Add Progress Entry'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Weight (lbs)</label>
              <input
                type="number"
                step="0.1"
                value={formData.weight || ''}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value ? parseFloat(e.target.value) : undefined })}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Body Fat (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.bodyFat || ''}
                onChange={(e) => setFormData({ ...formData, bodyFat: e.target.value ? parseFloat(e.target.value) : undefined })}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Measurements (inches)</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Chest</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.measurements?.chest || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    measurements: {
                      ...formData.measurements,
                      chest: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Waist</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.measurements?.waist || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    measurements: {
                      ...formData.measurements,
                      waist: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Hips</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.measurements?.hips || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    measurements: {
                      ...formData.measurements,
                      hips: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Arms</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.measurements?.arms || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    measurements: {
                      ...formData.measurements,
                      arms: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Thighs</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.measurements?.thighs || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    measurements: {
                      ...formData.measurements,
                      thighs: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Workouts Completed</label>
              <input
                type="number"
                value={formData.workoutsCompleted || ''}
                onChange={(e) => setFormData({ ...formData, workoutsCompleted: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Nutrition Score (1-10)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={formData.nutritionScore || ''}
                onChange={(e) => setFormData({ ...formData, nutritionScore: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {entry ? 'Update' : 'Add'} Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
