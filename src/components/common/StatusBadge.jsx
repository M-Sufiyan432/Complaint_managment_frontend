import React from 'react';
import { getStatusColor } from '../../utils/helpers';
import { COMPLAINT_STATUSES } from '../../utils/constants';

export const StatusBadge = ({ status }) => {
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
      {COMPLAINT_STATUSES[status]}
    </span>
  );
};