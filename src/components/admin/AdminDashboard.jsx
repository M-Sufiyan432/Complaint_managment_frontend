import React, { useState, useEffect } from 'react';
import { Header } from '../common/Header';
import { ComplaintTable } from './ComplaintTable';
import { UsersList } from './UsersList';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { adminService } from '../../services/adminService';
import { FileText, Users } from 'lucide-react';
import { Navbar } from '../common/Navbar';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('complaints');
  const [complaints, setComplaints] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (activeTab === 'complaints') {
        const data = await adminService.getAllComplaints();
        // console.log(data);
        
        setComplaints(data);
      } else {
        const data = await adminService.getAllUsers();
        setUsers(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleComplaintUpdate = () => {
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('complaints')}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'complaints'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            <FileText className="w-5 h-5" />
            Complaints
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'users'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            <Users className="w-5 h-5" />
            Users
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            {activeTab === 'complaints' && (
              <ComplaintTable 
                complaints={complaints} 
                onUpdate={handleComplaintUpdate}
              />
            )}
            {activeTab === 'users' && (
              <UsersList users={users} />
            )}
          </>
        )}
      </main>
    </div>
  );
};

