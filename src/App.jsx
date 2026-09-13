import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { api } from './api/client';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import EmployeeModal from './components/EmployeeModal';
import EmployeeDetailModal from './components/EmployeeDetailModal';
import ManagerList from './components/ManagerList';
import DutyManagement from './components/DutyManagement';
import LeaveManagement from './components/LeaveManagement';
import LoginModal from './components/LoginModal';
import Toast from './components/Toast';

export default function App() {
  const { user, token } = useAuth();
  const [currentTab, setCurrentTab] = useState('overview');

  // Data states
  const [employees, setEmployees] = useState([]);
  const [managers, setManagers] = useState([]);
  const [duties, setDuties] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Fetch all data
  const fetchData = async () => {
    try {
      const [empData, mgrData, dutyData, leaveData] = await Promise.all([
        api.employees.getAll(token),
        api.managers.getAll(token),
        api.duties.getAll(token),
        api.leaves.getAll(token)
      ]);

      if (Array.isArray(empData)) setEmployees(empData);
      if (Array.isArray(mgrData)) setManagers(mgrData);
      if (Array.isArray(dutyData)) setDuties(dutyData);
      if (Array.isArray(leaveData)) setLeaves(leaveData);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && user) {
      fetchData();
    } else {
      setEmployees([]);
      setManagers([]);
      setDuties([]);
      setLeaves([]);
      setLoading(false);
      setIsLoginModalOpen(true);
    }
  }, [token, user]);

  // Actions
  const handleAddEmployee = async (newEmpData) => {
    try {
      await api.employees.create(newEmpData, token);
      addToast(`Employee "${newEmpData.name}" registered successfully!`);
      fetchData();
    } catch (err) {
      addToast(err.message || 'Failed to register employee', 'error');
    }
  };

  const handleUpdateEmployeeStatus = async (empid, status) => {
    try {
      await api.employees.updateStatus(empid, status, token);
      addToast(`Employee status updated to ${status}!`);
      fetchData();
    } catch (err) {
      addToast('Failed to update status', 'error');
    }
  };

  const handleDeleteEmployee = async (eid, name) => {
    if (!window.confirm(`Are you sure you want to delete employee "${name}"?`)) return;
    try {
      await api.employees.delete(eid, token);
      addToast(`Employee "${name}" deleted.`);
      fetchData();
    } catch (err) {
      addToast('Failed to delete employee', 'error');
    }
  };

  const handleViewEmployee = (emp) => {
    setSelectedEmployee(emp);
    setIsDetailModalOpen(true);
  };

  const handleAddManager = async (mgrData) => {
    try {
      await api.managers.create(mgrData, token);
      addToast(`Manager "${mgrData.name}" added successfully!`);
      fetchData();
    } catch (err) {
      addToast('Failed to add manager', 'error');
    }
  };

  const handleDeleteManager = async (mid, name) => {
    if (!window.confirm(`Are you sure you want to remove manager "${name}"?`)) return;
    try {
      await api.managers.delete(mid, token);
      addToast(`Manager "${name}" deleted.`);
      fetchData();
    } catch (err) {
      addToast('Failed to delete manager', 'error');
    }
  };

  const handleAssignDuty = async (dutyData) => {
    try {
      await api.duties.assign(dutyData, token);
      addToast(`Duty "${dutyData.title}" delegated successfully!`);
      fetchData();
    } catch (err) {
      addToast('Failed to assign duty', 'error');
    }
  };

  const handleApplyLeave = async (leaveData) => {
    if (!user?.id) {
      addToast('Please sign in as an employee to apply for leave', 'error');
      setIsLoginModalOpen(true);
      return;
    }
    try {
      await api.leaves.apply(leaveData, user.id, token);
      addToast('Time-off request submitted successfully!');
      fetchData();
    } catch (err) {
      addToast('Failed to submit leave application', 'error');
    }
  };

  const handleUpdateLeaveStatus = async (leaveId, status) => {
    try {
      await api.leaves.updateStatus(leaveId, status, token);
      addToast(`Leave request marked as ${status}!`);
      fetchData();
    } catch (err) {
      addToast('Failed to update leave status', 'error');
    }
  };

  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;

  return (
    <div className="app-layout">
      {/* Fixed Sidebar */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        counts={{
          employees: employees.length,
          managers: managers.length,
          duties: duties.length,
          pendingLeaves
        }}
      />

      {/* Main Content Area */}
      <div className="main-content">
        <Navbar
          onOpenLogin={() => setIsLoginModalOpen(true)}
          pendingLeaveCount={pendingLeaves}
        />

        <main className="content-body">
          {currentTab === 'overview' && (
            <Dashboard
              employees={employees}
              managers={managers}
              duties={duties}
              leaves={leaves}
              onNavigate={setCurrentTab}
              onAddEmployee={() => setIsEmployeeModalOpen(true)}
              onAssignDuty={() => setCurrentTab('duties')}
              onApplyLeave={() => setCurrentTab('leaves')}
            />
          )}

          {currentTab === 'employees' && (
            <EmployeeList
              employees={employees}
              onAddEmployee={() => setIsEmployeeModalOpen(true)}
              onViewEmployee={handleViewEmployee}
              onUpdateStatus={handleUpdateEmployeeStatus}
              onDeleteEmployee={handleDeleteEmployee}
            />
          )}

          {currentTab === 'managers' && (
            <ManagerList
              managers={managers}
              onAddManager={handleAddManager}
              onDeleteManager={handleDeleteManager}
            />
          )}

          {currentTab === 'duties' && (
            <DutyManagement
              duties={duties}
              employees={employees}
              onAssignDuty={handleAssignDuty}
            />
          )}

          {currentTab === 'leaves' && (
            <LeaveManagement
              leaves={leaves}
              onApplyLeave={handleApplyLeave}
              onUpdateStatus={handleUpdateLeaveStatus}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <EmployeeModal
        isOpen={isEmployeeModalOpen}
        onClose={() => setIsEmployeeModalOpen(false)}
        onSave={handleAddEmployee}
      />

      <EmployeeDetailModal
        employee={selectedEmployee}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        duties={duties}
        leaves={leaves}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={(msg) => addToast(msg, 'success')}
      />

      {/* Floating Notifications */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
