import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts, removeToast }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      zIndex: 9999
    }}>
      {toasts.map(toast => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 18px',
              background: '#13192c',
              border: `1px solid ${isSuccess ? 'rgba(16, 185, 129, 0.4)' : isError ? 'rgba(244, 63, 94, 0.4)' : 'rgba(99, 102, 241, 0.4)'}`,
              borderRadius: '10px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
              color: '#ffffff',
              minWidth: '280px',
              maxWidth: '420px',
              animation: 'slideDown 0.25s ease-out'
            }}
          >
            {isSuccess && <CheckCircle size={18} color="#10b981" />}
            {isError && <AlertCircle size={18} color="#f43f5e" />}
            {!isSuccess && !isError && <Info size={18} color="#6366f1" />}

            <div style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500 }}>
              {toast.message}
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '2px'
              }}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
