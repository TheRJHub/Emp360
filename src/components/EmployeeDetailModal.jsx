import React from 'react';
import { X, Mail, Phone, Building2, Briefcase, Calendar, CheckCircle, Clock, Shield } from 'lucide-react';

export default function EmployeeDetailModal({ employee, isOpen, onClose, duties = [], leaves = [] }) {
  if (!isOpen || !employee) return null;

  const empDuties = duties.filter(d => d.employee?.id === employee.id || d.emp_id === employee.id);
  const empLeaves = leaves.filter(l => l.employee?.id === employee.id || l.emp_id === employee.id);

  const status = employee.accountstatus || 'Pending';
  const isAccepted = status.toLowerCase() === 'accepted';

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '680px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {employee.avatar ? (
              <img
                src={employee.avatar}
                alt={employee.name}
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--accent-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 700
              }}>
                {employee.name ? employee.name.charAt(0) : 'E'}
              </div>
            )}
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{employee.name}</h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>
                {employee.designation} · {employee.departmant || employee.department}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* Metadata Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '14px',
            background: 'rgba(255, 255, 255, 0.02)',
            padding: '16px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)'
          }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Email</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 500 }}>{employee.email}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Contact</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 500 }}>{employee.contact}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Username</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 500 }}>@{employee.username}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Account Status</div>
              <span className={`badge ${isAccepted ? 'badge-accepted' : 'badge-pending'}`} style={{ marginTop: '4px' }}>
                <span className="badge-dot"></span> {status}
              </span>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Compensation</div>
              <div style={{ fontSize: '0.94rem', color: '#ffffff', fontWeight: 700 }}>
                ${Number(employee.salary || 0).toLocaleString()} / yr
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Demographics</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-main)', fontWeight: 500 }}>
                {employee.gender || 'Not specified'} · {employee.age} yrs
              </div>
            </div>
          </div>

          {/* Assigned Duties Section */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={16} color="var(--accent-cyan)" /> Assigned Duties & Workflows ({empDuties.length})
            </h4>
            {empDuties.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {empDuties.map((d, i) => (
                  <div key={i} style={{
                    padding: '12px 16px',
                    background: 'var(--bg-input)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{d.title}</span>
                      <span className="badge badge-accepted" style={{ fontSize: '0.68rem' }}>{d.status || 'Active'}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{d.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', fontStyle: 'italic' }}>
                No active duties currently assigned to this employee.
              </div>
            )}
          </div>

          {/* Leaves Section */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} color="var(--accent-amber)" /> Leave History ({empLeaves.length})
            </h4>
            {empLeaves.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {empLeaves.map((l, i) => (
                  <div key={i} style={{
                    padding: '12px 16px',
                    background: 'var(--bg-input)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{l.reason}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>
                        {l.startDate} to {l.endDate}
                      </div>
                    </div>
                    <span className={`badge ${l.status === 'Approved' ? 'badge-accepted' : 'badge-pending'}`}>
                      {l.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', fontStyle: 'italic' }}>
                No leave applications on file.
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-secondary">
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
