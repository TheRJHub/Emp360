import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CheckSquare, PlusCircle, User, Calendar, AlertCircle } from 'lucide-react';
import AssignDutyModal from './AssignDutyModal';

export default function DutyManagement({ duties, employees, onAssignDuty }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterPriority, setFilterPriority] = useState('ALL');

  const filteredDuties = duties.filter(d => {
    return filterPriority === 'ALL' || (d.priority && d.priority.toLowerCase() === filterPriority.toLowerCase());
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
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Duty & Task Delegation</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Assign strategic responsibilities, track ongoing initiatives, and oversee task completion.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <PlusCircle size={18} />
          Assign New Duty
        </button>
      </div>

      {/* Priority Filter */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {['ALL', 'Critical', 'High', 'Medium'].map(p => (
          <button
            key={p}
            onClick={() => setFilterPriority(p)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 600,
              border: '1px solid var(--border-subtle)',
              background: filterPriority === p ? 'var(--accent-gradient)' : 'rgba(255, 255, 255, 0.04)',
              color: filterPriority === p ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            {p === 'ALL' ? 'All Priorities' : p}
          </button>
        ))}
      </div>

      {/* Duties Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: '20px'
      }}>
        {filteredDuties.map(d => {
          const isCritical = d.priority === 'Critical';
          const isHigh = d.priority === 'High';

          return (
            <div key={d.id} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '4px',
                    background: isCritical ? 'rgba(244, 63, 94, 0.2)' : isHigh ? 'rgba(245, 158, 11, 0.2)' : 'rgba(6, 182, 212, 0.2)',
                    color: isCritical ? '#fb7185' : isHigh ? '#fbbf24' : '#38bdf8',
                    textTransform: 'uppercase'
                  }}>
                    {d.priority || 'Normal'} Priority
                  </span>

                  <span className="badge badge-accepted" style={{ fontSize: '0.7rem' }}>
                    {d.status || 'Active'}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                  {d.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.5, marginBottom: '18px' }}>
                  {d.description}
                </p>
              </div>

              <div style={{
                paddingTop: '14px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.8rem',
                color: 'var(--text-subtle)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)', fontWeight: 500 }}>
                    <User size={14} color="var(--accent-primary)" />
                    {d.employee?.name || 'Assigned Personnel'}
                  </div>
                  {d.dueDate && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Calendar size={13} />
                      Due {d.dueDate}
                    </div>
                  )}
                </div>

                <div style={{ fontSize: '0.74rem', color: 'var(--text-subtle)' }}>
                  Assigned by: {d.assignedBy || 'Department Leadership'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AssignDutyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        employees={employees}
        onSave={onAssignDuty}
      />
    </div>
  );
}
