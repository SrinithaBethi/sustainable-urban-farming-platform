import React from 'react';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Notification() {
  const { notification } = useApp();

  if (!notification) return null;

  const { message, type } = notification;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl glass-card text-white min-w-[320px] max-w-md transition-all duration-300 transform translate-y-0"
         style={{ 
           backgroundColor: type === 'warning' ? 'rgba(245, 158, 11, 0.9)' : type === 'info' ? 'rgba(14, 165, 233, 0.9)' : 'rgba(16, 185, 129, 0.9)',
           backdropFilter: 'blur(16px)'
         }}>
      {type === 'success' && <CheckCircle className="w-6 h-6 shrink-0 text-white animate-bounce" />}
      {type === 'warning' && <AlertTriangle className="w-6 h-6 shrink-0 text-white animate-pulse" />}
      {type === 'info' && <Info className="w-6 h-6 shrink-0 text-white" />}
      <p className="font-medium text-sm drop-shadow-sm">{message}</p>
    </div>
  );
}
