import { STATUS_COLORS } from './constants';

export const getStatusColor = (status) => {
  return STATUS_COLORS[status] || 'bg-gray-100 text-gray-800';
};

export const isValidStatusTransition = (currentStatus, newStatus) => {
  const validTransitions = {
    raised: ['in_progress', 'closed'],
    in_progress: ['waiting_on_user', 'resolved', 'closed'],
    waiting_on_user: ['in_progress', 'resolved', 'closed'],
    resolved: ['closed'],
    closed: []
  };
  
  return validTransitions[currentStatus]?.includes(newStatus) || false;
};