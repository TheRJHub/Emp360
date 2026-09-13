import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  Filter, 
  UserPlus, 
  Check, 
  X, 
  Trash2, 
  Eye, 
  Mail, 
  Phone, 
  Building2,
  AlertTriangle
} from 'lucide-react';

export default function EmployeeList({ 
  employees, 
  onAddEmployee, 
  onViewEmployee, 
  onUpdateStatus, 
  onDeleteEmployee 
}) {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  // Filter employees
  const filteredEmployees = employees.filter(emp => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      (emp.name && emp.name.toLowerCase().includes(term)) ||
      (emp.username && emp.username.toLowerCase().includes(term)) ||
      (emp.email && emp.email.toLowerCase().includes(term)) ||
      (emp.designation && emp.designation.toLowerCase().includes(term));

    const empDept = emp.departmant || emp.department || '';
    const matchesDept = selectedDept === 'ALL' || empDept.toLowerCase() === selectedDept.toLowerCase();

    const matchesStatus = selectedStatus === 'ALL' || (emp.accountstatus && emp.accountstatus.toLowerCase() === selectedStatus.toLowerCase());

    return matchesSearch && matchesDept && matchesStatus;
  });

  // Unique departments for filter dropdown
  const departments = ['ALL', ...new Set(employees.map(e => e.departmant || e.department).filter(Boolean))];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Top Header & Action */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Employee Directory</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Browse and manage all {employees.length} personnel, onboardings, and approval states.
          </p>
        </div>

        <button onClick={onAddEmployee} className="btn btn-primary">
          <UserPlus size={18} />
          Add New Employee
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="glass-card" style={{
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        flexWrap: 'wrap'
      }}>
        {/* Search Input */}
        <div style={{
          position: 'relative',
          flex: 1,
          minWidth: '240px'
        }}>
          <Search size={17} style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-subtle)'
          }} />
          <input
            type="text"
            placeholder="Search by name, role, email, username..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '40px' }}
          />
        </div>

        {/* Department Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Building2 size={16} color="var(--text-subtle)" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="form-select"
            style={{ width: 'auto', minWidth: '160px' }}
          >
            {departments.map(d => (
              <option key={d} value={d}>
                {d === 'ALL' ? 'All Departments' : d}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={16} color="var(--text-subtle)" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="form-select"
            style={{ width: 'auto', minWidth: '150px' }}
          >
            <option value="ALL">All Statuses</option>
            <option value="Accepted">Accepted (Active)</option>
            <option value="Pending">Pending Approval</option>
            <option value="Rejected">Rejected / Suspended</option>
          </select>
        </div>
      </div>

      {/* Employee Data Table */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee Personnel</th>
              <th>Department & Role</th>
              <th>Contact Details</th>
              <th>Compensation</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => {
                const status = emp.accountstatus || 'Pending';
                const isAccepted = status.toLowerCase() === 'accepted';
                const isPending = status.toLowerCase() === 'pending';
                const isRejected = status.toLowerCase() === 'rejected';

                return (
                  <tr key={emp.id}>
                    {/* Personnel Info */}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {emp.avatar ? (
                          <img
                            src={emp.avatar}
                            alt={emp.name}
                            style={{
                              width: '42px',
                              height: '42px',
                              borderRadius: '50%',
                              objectFit: 'cover',
                              border: '2px solid rgba(99, 102, 241, 0.4)'
                            }}
                          />
                        ) : (
                          <div style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            color: '#ffffff',
                            fontSize: '0.95rem'
                          }}>
                            {emp.name ? emp.name.charAt(0).toUpperCase() : 'E'}
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.94rem' }}>
                            {emp.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                            @{emp.username} · ID #{emp.id}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Department & Role */}
                    <td>
                      <div style={{ fontWeight: 500, color: 'var(--text-main)' }}>
                        {emp.designation || 'Specialist'}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>
                        {emp.departmant || emp.department || 'General'}
                      </div>
                    </td>

                    {/* Contact */}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        <Mail size={13} color="var(--text-subtle)" />
                        {emp.email}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '2px' }}>
                        <Phone size={13} color="var(--text-subtle)" />
                        {emp.contact}
                      </div>
                    </td>

                    {/* Salary */}
                    <td>
                      <div style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.92rem' }}>
                        ${Number(emp.salary || 0).toLocaleString()}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)' }}>
                        Annual Base
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td>
                      <span className={`badge ${isAccepted ? 'badge-accepted' : isPending ? 'badge-pending' : 'badge-rejected'}`}>
                        <span className="badge-dot"></span>
                        {status}
                      </span>
                    </td>

                    {/* Action Controls */}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                        {/* Quick Approval Actions if Pending */}
                        {isPending && (
                          <>
                            <button
                              onClick={() => onUpdateStatus(emp.id, 'Accepted')}
                              title="Approve Account"
                              className="btn btn-emerald btn-sm"
                              style={{ padding: '6px 10px' }}
                            >
                              <Check size={14} /> Accept
                            </button>
                            <button
                              onClick={() => onUpdateStatus(emp.id, 'Rejected')}
                              title="Reject Account"
                              className="btn btn-rose btn-sm"
                              style={{ padding: '6px 10px' }}
                            >
                              <X size={14} /> Reject
                            </button>
                          </>
                        )}

                        {/* View Details Button */}
                        <button
                          onClick={() => onViewEmployee(emp)}
                          title="View Profile Details"
                          className="btn btn-secondary btn-icon"
                        >
                          <Eye size={15} />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => onDeleteEmployee(emp.id, emp.name)}
                          title="Delete Employee Record"
                          className="btn btn-secondary btn-icon"
                          style={{ color: '#fb7185' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '6px' }}>
                    No employees matching search criteria
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
                    Try adjusting your filters or click "Add New Employee" to register a team member.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
