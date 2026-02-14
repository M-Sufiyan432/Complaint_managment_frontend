import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Header } from '../common/Header';
import {Navbar} from "../common/Navbar"
import { ComplaintCard } from './ComplaintCard';
import { ComplaintForm } from './ComplaintForm';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { useComplaints } from '../../hooks/useComplaints';

export const UserDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const { complaintData, loading, error, createComplaint, fetchComplaints } = useComplaints();
  // console.log("Test complaints",complaints);
  

  const handleCreateComplaint = async (data) => {
    await createComplaint(data);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Complaints</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
            New Complaint
          </button>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
            {error}
          </div>
        )}

        {showForm && (
          <div className="mb-6">
            <ComplaintForm
              onSubmit={handleCreateComplaint}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        <div className="grid gap-4">
          {complaintData.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No complaints yet. Create your first one!
            </div>
          ) : (
            complaintData.map((complaint) => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onUpdate={fetchComplaints}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};
