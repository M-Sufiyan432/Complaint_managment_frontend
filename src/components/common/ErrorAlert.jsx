import React from 'react';
import { AlertCircle } from 'lucide-react';

export const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative flex items-center gap-2">
      <AlertCircle className="w-5 h-5" />
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="absolute top-0 right-0 px-4 py-3">
          <span className="text-2xl">&times;</span>
        </button>
      )}
    </div>
  );
};
