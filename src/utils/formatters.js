import { format, formatDistance, parseISO } from 'date-fns';

export const formatDate = (date) => {
  return format(parseISO(date), 'MMM dd, yyyy');
};

export const formatDateTime = (date) => {
  return format(parseISO(date), 'MMM dd, yyyy HH:mm');
};

export const formatTimeAgo = (date) => {
  return formatDistance(parseISO(date), new Date(), { addSuffix: true });
};

export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};
