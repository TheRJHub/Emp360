import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  UserCheck, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight, 
  UserPlus, 
  PlusCircle, 
  Calendar,
  Sparkles,
  Shield
} from 'lucide-react';

export default function Dashboard({ 
  employees, 
  managers, 
  duties, 
  leaves, 
  onNavigate, 
  onAddEmployee, 
  onAssignDuty, 
  onApplyLeave 
}) {
  const { user } = useAuth();

  const totalEmployees = employees.length;
  const acceptedEmployees = employees.filter(e => e.accountstatus === 'Accepted').length;
  const pendingEmployees = employees.filter(e => e.accountstatus === 'Pending').length;
  const totalManagers = managers.length;
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  const completedDuties = duties.filter(d => d.status === 'Completed').length;
  const inProgressDuties = duties.filter(d => d.status === 'In Progress').length;

  // Department counts
  const deptMap = {};
  employees.forEach(e => {
    const dept = e.departmant || e.department || 'General';
    deptMap[dept] = (deptMap[dept] || 0) + 1;
  });

  const kpis = [
    {
      title: 'Total Workforce',
      value: totalEmployees,
      subtext: `${acceptedEmployees} Active · ${pendingEmployees} Pending Approval`,
      icon: Users,
      color: '#6366f1',
      bgGlow: 'rgba(99, 102, 241, 0.15)',
      trend: '+14% MoM'
    },
    {
      title: 'Active Leadership',
      value: totalManagers,
      subtext: 'Department Managers overseeing teams',
      icon: UserCheck,
      color: '#06b6d4',
      bgGlow: 'rgba(6, 182, 212, 0.15)',
      trend: '100% Active'
    },
    {
      title: 'Pending Time-Off Requests',
      value: pendingLeaves,
      subtext: pendingLeaves > 0 ? 'Requires manager/admin approval' : 'All requests processed',
      icon: Clock,
      color: pendingLeaves > 0 ? '#f59e0b' : '#10b981',
      bgGlow: pendingLeaves > 0 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
      trend: pendingLeaves > 0 ? 'Needs Action' : 'All Clear'
    },
    {
      title: 'Assigned Duties & Tasks',
      value: duties.length,
      subtext: `${completedDuties} Completed · ${inProgressDuties} In Progress`,
      icon: CheckCircle2,
      color: '#10b981',
      bgGlow: 'rgba(16, 185, 129, 0.15)',
      trend: '88% On-Time'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      {/* Welcome Hero Banner */}
      <div className="glass-card" style={{
        padding: '28px 32px',
        background: 'linear-gradient(135deg, rgba(26, 34, 60, 0.8) 0%, rgba(15, 20, 36, 0.9) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div style={{ maxWidth: '650px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="badge badge-role">
              <Shield size={13} /> {user?.role || 'User'} Console
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Emp360 Enterprise Node
            </span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '8px', lineHeight: 1.2 }}>
            Welcome back, <span style={{ color: 'var(--accent-cyan)' }}>{user?.name || user?.username}</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
            Workforce operations, automated duty delegation, and employee approval workflows are operational.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={onAddEmployee} className="btn btn-primary">
            <UserPlus size={17} />
            Add Employee
          </button>
          <button onClick={onAssignDuty} className="btn btn-secondary">
            <PlusCircle size={17} />
            Assign Duty
          </button>
          <button onClick={onApplyLeave} className="btn btn-outline">
            <Calendar size={17} />
            Apply Leave
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px'
      }}>
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: kpi.bgGlow,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1px solid ${kpi.color}40`
                }}>
                  <Icon size={24} color={kpi.color} />
                </div>
                <span style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  color: kpi.color,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {kpi.trend} <ArrowUpRight size={13} />
                </span>
              </div>

              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {kpi.title}
              </div>
              <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 6px 0', fontFamily: "'Outfit', sans-serif" }}>
                {kpi.value}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                {kpi.subtext}
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics & Distribution Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
        gap: '24px'
      }}>
        {/* Department Breakdown */}
        <div className="glass-card" style={{ padding: '26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.15rem' }}>Department Allocation</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>{Object.keys(deptMap).length} Active Units</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {Object.entries(deptMap).map(([dept, count], idx) => {
              const pct = Math.round((count / (totalEmployees || 1)) * 100);
              const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
              const col = colors[idx % colors.length];

              return (
                <div key={dept}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{dept}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{count} ({pct}%)</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: col,
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 0.5s ease-out'
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="glass-card" style={{ padding: '26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.15rem' }}>Live Operations Feed</h3>
            <span className="badge badge-accepted">Synchronized</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {duties.slice(0, 3).map((d, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--accent-cyan)',
                  marginTop: '6px',
                  boxShadow: '0 0 8px var(--accent-cyan)'
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    Duty Assigned: {d.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Assignee: {d.employee?.name || 'Employee'} · Priority: {d.priority || 'Medium'}
                  </div>
                </div>
              </div>
            ))}

            {leaves.slice(0, 2).map((l, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: l.status === 'Approved' ? 'var(--accent-emerald)' : 'var(--accent-amber)',
                  marginTop: '6px'
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    Leave Application: {l.employee?.name || 'Employee'}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {l.startDate} to {l.endDate} · Status: {l.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
