import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import { complaintService } from '../../services/complaintService';
import { formatDuration } from '../../utils/formatters';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const ComplaintMetrics = ({ complaintId }) => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMetrics();
  }, [complaintId]);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const data = await complaintService.getComplaintMetrics(complaintId);
      setMetrics(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-red-600">Failed to load metrics: {error}</p>
      </div>
    );
  }

  if (!metrics) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-blue-600" />
        Complaint Metrics
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Total Time</p>
              <p className="text-xl font-bold text-gray-900">
                {formatDuration(metrics.total_time_minutes)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Time in Current Status</p>
              <p className="text-xl font-bold text-gray-900">
                {formatDuration(metrics.time_in_current_status_minutes)}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Current Status: <span className="font-medium">{metrics.current_status}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

