import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CalendarClock, PlusCircle, Check, X, Calendar, User, Clock } from 'lucide-react';
import ApplyLeaveModal from './ApplyLeaveModal';
import confetti from 'canvas-confetti';

export default function LeaveManagement({ leaves, onApplyLeave, onUpdateStatus }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const { user } = useAuth();

  const handleApprove = (id) => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
    onUpdateStatus(id, 'Approved');
  };

  const filteredLeaves = leaves.filter(l => {
    return statusFilter === 'ALL' || (l.status && l.status.toLowerCase() === statusFilter.toLowerCase());
  });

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
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Leave & Time-Off Management</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Review pending leave requests, approve vacation allowances, and track team availability.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <PlusCircle size={18} />
          Apply for Time-Off
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {['ALL', 'Pending', 'Approved', 'Rejected'].map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 600,
              border: '1px solid var(--border-subtle)',
              background: statusFilter === s ? 'var(--accent-gradient)' : 'rgba(255, 255, 255, 0.04)',
              color: statusFilter === s ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            {s === 'ALL' ? 'All Requests' : s}
          </button>
        ))}
      </div>

      {/* Leaves List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {filteredLeaves.map(leave => {
          const isPending = leave.status === 'Pending';
          const isApproved = leave.status === 'Approved';

          return (
            <div key={leave.id} className="glass-card" style={{
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px'
            }}>
              {/* Employee & Reason */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '280px' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: isApproved ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isApproved ? '#10b981' : '#f59e0b'
                }}>
                  <CalendarClock size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>
                    {leave.employee?.name || 'Personnel'}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: '400px' }}>
                    "{leave.reason}"
                  </div>
                </div>
              </div>

              {/* Date Duration */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: 'var(--text-main)' }}>
                <Calendar size={15} color="var(--accent-cyan)" />
                <span style={{ fontWeight: 600 }}>{leave.startDate}</span>
                <span style={{ color: 'var(--text-subtle)' }}>to</span>
                <span style={{ fontWeight: 600 }}>{leave.endDate}</span>
              </div>

              {/* Status Badge */}
              <div>
                <span className={`badge ${isApproved ? 'badge-approved' : isPending ? 'badge-pending' : 'badge-rejected'}`}>
                  <span className="badge-dot"></span>
                  {leave.status}
                </span>
              </div>

              {/* Actions for Manager / Admin */}
              <div style={{ display: 'flex', gap: '8px' }}>
                {isPending && (user?.role === 'admin' || user?.role === 'manager') ? (
                  <>
                    <button
                      onClick={() => handleApprove(leave.id)}
                      className="btn btn-emerald btn-sm"
                    >
                      <Check size={14} /> Approve
                    </button>
                    <button
                      onClick={() => onUpdateStatus(leave.id, 'Rejected')}
                      className="btn btn-rose btn-sm"
                    >
                      <X size={14} /> Decline
                    </button>
                  </>
                ) : (
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                    Processed
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {filteredLeaves.length === 0 && (
          <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No leave applications found matching current filter.
          </div>
        )}
      </div>

      <ApplyLeaveModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onApplyLeave}
      />
    </div>
  );
}
