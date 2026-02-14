import React, { useState } from 'react';
import { Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { formatDateTime, formatTimeAgo } from '../../utils/formatters';
import { COMPLAINT_TYPES } from '../../utils/constants';
import { complaintService } from '../../services/complaintService';

export const ComplaintCard = ({ complaint }) => {
  const [expanded, setExpanded] = useState(false);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadMetrics = async () => {
    if (!metrics) {
      try {
        setLoading(true);
        const data = await complaintService.getComplaintMetrics(complaint.id);
        setMetrics(data);
      } catch (error) {
        console.error('Failed to load metrics:', error);
      } finally {
        setLoading(false);
      }
    }
    setExpanded(!expanded);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg">
            {COMPLAINT_TYPES[complaint.complaint_type]}
          </h3>
          <p className="text-sm text-gray-500">#{complaint.id}</p>
        </div>
        <StatusBadge status={complaint.status} />
      </div>

      <div className="text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>Created {formatTimeAgo(complaint.created_at)}</span>
        </div>
        <p className="mt-1">Updated: {formatDateTime(complaint.updated_at)}</p>
      </div>

      <button
        onClick={loadMetrics}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
      >
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        {expanded ? 'Hide Details' : 'Show Details'}
      </button>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          {loading ? (
            <p className="text-gray-500">Loading metrics...</p>
          ) : metrics ? (
            <div className="space-y-2 text-sm">
              <p><strong>Total Time:</strong> {metrics.total_time_minutes} minutes</p>
              <p><strong>Time in Current Status:</strong> {metrics.time_in_current_status_minutes} minutes</p>
              
              <div className="mt-3">
                <strong>Details:</strong>
                <pre className="mt-2 bg-gray-50 p-3 rounded text-xs overflow-auto">
                  {JSON.stringify(complaint.data, null, 2)}
                </pre>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

