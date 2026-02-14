import React, { useState } from 'react';
import { COMPLAINT_TYPES } from '../../utils/constants';

export const ComplaintForm = ({ onSubmit, onCancel }) => {
  const [complaintType, setComplaintType] = useState('');
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleTypeChange = (type) => {
    setComplaintType(type);
    setFormData({});
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      await onSubmit({
        complaint_type: complaintType,
        details: formData
      });
      setComplaintType('');
      setFormData({});
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const renderFormFields = () => {
    switch (complaintType) {
      case 'live_demo':
        return (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Business Name *</label>
              <input
                type="text"
                value={formData.business_name || ''}
                onChange={(e) => setFormData({...formData, business_name: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Contact Number *</label>
              <input
                type="tel"
                value={formData.contact_number || ''}
                onChange={(e) => setFormData({...formData, contact_number: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Preferred Date *</label>
              <input
                type="date"
                value={formData.preferred_date || ''}
                onChange={(e) => setFormData({...formData, preferred_date: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Preferred Time *</label>
              <input
                type="time"
                value={formData.preferred_time || ''}
                onChange={(e) => setFormData({...formData, preferred_time: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Demo Type *</label>
              <select
                value={formData.demo_type || ''}
                onChange={(e) => setFormData({...formData, demo_type: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              >
                <option value="">Select...</option>
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>
          </>
        );

      case 'technical_issue':
        return (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Module *</label>
              <input
                type="text"
                value={formData.module || ''}
                onChange={(e) => setFormData({...formData, module: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Platform *</label>
              <input
                type="text"
                value={formData.platform || ''}
                onChange={(e) => setFormData({...formData, platform: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Error Code</label>
              <input
                type="text"
                value={formData.error_code || ''}
                onChange={(e) => setFormData({...formData, error_code: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Issue Description *</label>
              <textarea
                value={formData.issue_description || ''}
                onChange={(e) => setFormData({...formData, issue_description: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                rows="4"
                required
              ></textarea>
            </div>
          </>
        );

      case 'billing_issue':
        return (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Invoice ID *</label>
              <input
                type="text"
                value={formData.invoice_id || ''}
                onChange={(e) => setFormData({...formData, invoice_id: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Transaction ID *</label>
              <input
                type="text"
                value={formData.transaction_id || ''}
                onChange={(e) => setFormData({...formData, transaction_id: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Amount *</label>
              <input
                type="number"
                value={formData.amount || ''}
                onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value)})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Currency *</label>
              <input
                type="text"
                value={formData.currency || ''}
                onChange={(e) => setFormData({...formData, currency: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Issue Reason *</label>
              <textarea
                value={formData.issue_reason || ''}
                onChange={(e) => setFormData({...formData, issue_reason: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                rows="3"
                required
              ></textarea>
            </div>
          </>
        );

      case 'feedback':
        return (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Rating *</label>
              <select
                value={formData.rating || ''}
                onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              >
                <option value="">Select...</option>
                <option value="1">1 - Poor</option>
                <option value="2">2 - Fair</option>
                <option value="3">3 - Good</option>
                <option value="4">4 - Very Good</option>
                <option value="5">5 - Excellent</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Category *</label>
              <input
                type="text"
                value={formData.category || ''}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Comments *</label>
              <textarea
                value={formData.comments || ''}
                onChange={(e) => setFormData({...formData, comments: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
                rows="4"
                required
              ></textarea>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">Create New Complaint</h2>

      {errors.submit && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {errors.submit}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Complaint Type *</label>
          <select
            value={complaintType}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
            required
          >
            <option value="">Select a complaint type...</option>
            {Object.entries(COMPLAINT_TYPES).map(([key, value]) => (
              <option key={key} value={key}>{value}</option>
            ))}
          </select>
        </div>

        {renderFormFields()}

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            disabled={loading || !complaintType}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

