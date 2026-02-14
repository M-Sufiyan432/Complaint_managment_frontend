import React, { useState, useEffect } from 'react';
import { X, Clock } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { formatDateTime, formatDuration } from '../../utils/formatters';
import { COMPLAINT_TYPES } from '../../utils/constants';
import { complaintService } from '../../services/complaintService';

export const ComplaintDetails = ({ complaint, onClose }) => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, [complaint.id]);
  
  const fetchMetrics = async () => {
    console.log(complaint.details);
    
    try {
      const data = await complaintService.getComplaintMetrics(complaint.id);
      console.log(data);
      
      setMetrics(data);
    } catch (error) {
      console.error('Failed to fetch metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Complaint Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Complaint ID</p>
                <p className="font-medium">#{complaint.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">User ID</p>
                <p className="font-medium">{complaint.user_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Type</p>
                <p className="font-medium">{COMPLAINT_TYPES[complaint.complaint_type]}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <StatusBadge status={complaint.status} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Created At</p>
                <p className="font-medium">{formatDateTime(complaint.created_at)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Updated At</p>
                <p className="font-medium">{formatDateTime(complaint.updated_at)}</p>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Time Metrics
            </h3>
            {loading ? (
              <LoadingSpinner />
            ) : metrics ? (
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Time:</span>
                  <span className="font-medium">{formatDuration(metrics.total_time_minutes)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time in Current Status:</span>
                  <span className="font-medium">{formatDuration(metrics.time_in_current_status_minutes)}</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Unable to load metrics</p>
            )}
          </div>

          {/* Complaint Data */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Complaint Details</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              {renderComplaintData(complaint)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to render complaint-specific data
const renderComplaintData = (complaint) => {
  const data = complaint.data || {};

  switch (complaint.complaint_type) {
    case 'live_demo':
      return (
        <div className="space-y-2">
          <div><strong>Business Name:</strong> {complaint.details.business_name}</div>
          <div><strong>Contact Number:</strong> {data.contact_number}</div>
          <div><strong>Preferred Date:</strong> {complaint.details.preferred_date}</div>
          <div><strong>Preferred Time:</strong> {complaint.details.preferred_time}</div>
          <div><strong>Demo Type:</strong> {data.demo_type}</div>
        </div>
      );

    case 'technical_issue':
      return (
        <div className="space-y-2">
          <div><strong>Module:</strong> {complaint.details.module}</div>
          <div><strong>Platform:</strong> {complaint.details.platform}</div>
          {data.error_code && <div><strong>Error Code:</strong> {data.error_code}</div>}
          <div><strong>Description:</strong> {complaint.details.issue_description}</div>
          {data.attachments && data.attachments.length > 0 && (
            <div>
              <strong>Attachments:</strong>
              <ul className="list-disc list-inside mt-1">
                {data.attachments.map((file, idx) => (
                  <li key={idx}>{file}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );

    case 'billing_issue':
      return (
        <div className="space-y-2">
          <div><strong>Invoice ID:</strong> {data.invoice_id}</div>
          <div><strong>Transaction ID:</strong> {data.transaction_id}</div>
          <div><strong>Amount:</strong> {data.currency} {data.amount}</div>
          <div><strong>Issue Reason:</strong> {data.issue_reason}</div>
        </div>
      );

    case 'feedback':
      return (
        <div className="space-y-2">
          <div><strong>Rating:</strong> {data.rating}/5</div>
          <div><strong>Category:</strong> {data.category}</div>
          <div><strong>Comments:</strong> {data.comments}</div>
        </div>
      );

    default:
      return (
        <pre className="text-sm overflow-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      );
  }
};

