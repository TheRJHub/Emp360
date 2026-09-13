import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  CheckSquare, 
  CalendarClock, 
  Database,
  Terminal,
  Layers
} from 'lucide-react';

export default function Sidebar({ currentTab, setCurrentTab, counts }) {
  const navItems = [
    {
      id: 'overview',
      label: 'Executive Overview',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'employees',
      label: 'Employee Directory',
      icon: Users,
      badge: counts.employees
    },
    {
      id: 'managers',
      label: 'Manager Leadership',
      icon: UserCheck,
      badge: counts.managers
    },
    {
      id: 'duties',
      label: 'Task & Duty Delegation',
      icon: CheckSquare,
      badge: counts.duties
    },
    {
      id: 'leaves',
      label: 'Leave Applications',
      icon: CalendarClock,
      badge: counts.pendingLeaves > 0 ? `${counts.pendingLeaves} req` : null,
      badgeColor: counts.pendingLeaves > 0 ? 'var(--accent-rose)' : null
    }
  ];

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '24px 16px',
      zIndex: 90
    }}>
      {/* Upper Navigation Section */}
      <div>
        {/* Brand Icon Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 12px 28px 12px',
          borderBottom: '1px solid var(--border-subtle)',
          marginBottom: '24px'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
          }}>
            <Layers size={20} color="#ffffff" />
          </div>
          <div>
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '1.2rem',
              fontWeight: 800,
              color: 'var(--text-main)'
            }}>
              Emp360
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', fontWeight: 600 }}>
              v1.0.0 Enterprise
            </div>
          </div>
        </div>

        {/* Navigation Section Title */}
        <div style={{
          fontSize: '0.68rem',
          fontWeight: 700,
          color: 'var(--text-subtle)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '0 12px 10px 12px'
        }}>
          Workforce Hub
        </div>

        {/* Nav Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '11px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  outline: 'none',
                  position: 'relative'
                }}
              >
                {isActive && (
                  <span style={{
                    position: 'absolute',
                    left: 0,
                    top: '20%',
                    height: '60%',
                    width: '3.5px',
                    borderRadius: '0 4px 4px 0',
                    background: 'var(--accent-gradient)'
                  }}></span>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Icon 
                    size={19} 
                    color={isActive ? 'var(--accent-cyan)' : 'var(--text-subtle)'} 
                  />
                  <span style={{ fontSize: '0.88rem', fontWeight: isActive ? 600 : 500 }}>
                    {item.label}
                  </span>
                </div>

                {item.badge && (
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: item.badgeColor || 'rgba(255, 255, 255, 0.08)',
                    color: item.badgeColor ? '#ffffff' : 'var(--text-muted)'
                  }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Backend Infrastructure Info Card */}
      <div style={{
        background: 'rgba(18, 24, 43, 0.7)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '14px',
        fontSize: '0.78rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#38bdf8', fontWeight: 600 }}>
          <Database size={15} />
          <span>Core Infrastructure</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-subtle)', marginBottom: '4px' }}>
          <span>Backend</span>
          <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>Spring Boot 3.3</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-subtle)', marginBottom: '4px' }}>
          <span>Database</span>
          <span style={{ color: '#34d399', fontWeight: 500 }}>H2 In-Memory</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-subtle)' }}>
          <span>REST Port</span>
          <span style={{ color: '#fbbf24', fontWeight: 500 }}>2027</span>
        </div>
      </div>
    </aside>
  );
}
