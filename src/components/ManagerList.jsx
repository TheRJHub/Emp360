import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserCheck, UserPlus, Mail, Phone, Building2, Trash2 } from 'lucide-react';
import ManagerModal from './ManagerModal';

export default function ManagerList({ managers, onAddManager, onDeleteManager }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Manager Leadership</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Department directors and team leads authorized to delegate duties and review leaves.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <UserPlus size={18} />
          Add Department Manager
        </button>
      </div>

      {/* Managers Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {managers.map((mgr) => (
          <div key={mgr.id} className="glass-card" style={{ padding: '24px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '1.2rem',
                boxShadow: '0 4px 14px rgba(6, 182, 212, 0.3)'
              }}>
                {mgr.name ? mgr.name.charAt(0).toUpperCase() : 'M'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>
                  {mgr.name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                  @{mgr.username} · Manager ID #{mgr.id}
                </div>
              </div>

              {user?.role === 'admin' && (
                <button
                  onClick={() => onDeleteManager(mgr.id, mgr.name)}
                  title="Delete Manager"
                  className="btn btn-secondary btn-icon"
                  style={{ color: '#fb7185' }}
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                <Building2 size={15} color="var(--text-subtle)" />
                <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>
                  {mgr.department || 'Operations'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                <Mail size={15} color="var(--text-subtle)" />
                <span>{mgr.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                <Phone size={15} color="var(--text-subtle)" />
                <span>{mgr.contact || '+1-555-0100'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ManagerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onAddManager}
      />
    </div>
  );
}
