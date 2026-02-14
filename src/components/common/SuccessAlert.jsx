import React from 'react';
import { CheckCircle } from 'lucide-react';

export const SuccessAlert = ({ message, onClose }) => {
  return (
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative flex items-center gap-2">
      <CheckCircle className="w-5 h-5" />
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="absolute top-0 right-0 px-4 py-3">
          <span className="text-2xl">&times;</span>
        </button>
      )}
    </div>
  );
};

