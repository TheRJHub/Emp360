// Unified API client for Emp360 with Spring Boot connectivity

const API_BASE = 'http://localhost:2027';

// Helper to make fetch calls to Spring Boot API
async function apiCall(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  if (!res.ok) {
    const errBody = await res.text();
    let parsedMsg = errBody;
    try {
      const jsonErr = JSON.parse(errBody);
      parsedMsg = jsonErr.message || errBody;
    } catch {
      // ignore
    }
    throw new Error(parsedMsg || `HTTP ${res.status}`);
  }

  const contentType = res.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return await res.json();
  }
  return await res.text();
}

export const api = {
  // Authentication
  auth: {
    login: async (identifier, password) => {
      return apiCall('/auth/checkapi/checklogin', {
        method: 'POST',
        body: JSON.stringify({ identifier, password })
      });
    }
  },

  // Employees Management
  employees: {
    getAll: async (token) => {
      return apiCall('/admin/viewallemployees', {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    getById: async (id, token) => {
      return apiCall(`/employee/viewprofile?empid=${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    create: async (employeeData, token) => {
      return apiCall('/employee/register', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(employeeData)
      });
    },
    updateStatus: async (empid, status, token) => {
      return apiCall(`/admin/updateempaccstatus?empid=${empid}&status=${status}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    delete: async (eid, token) => {
      return apiCall(`/admin/deleteemployee?eid=${eid}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
    }
  },

  // Managers Management
  managers: {
    getAll: async (token) => {
      return apiCall('/admin/viewallmanagers', {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    create: async (managerData, token) => {
      return apiCall('/admin/addmanager', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(managerData)
      });
    },
    delete: async (mid, token) => {
      return apiCall(`/admin/deletemanager?mid=${mid}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
    }
  },

  // Duties & Tasks
  duties: {
    getAll: async (token) => {
      return apiCall('/admin/viewemployeeduties?eid=1', {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    assign: async (dutyData, token) => {
      return apiCall(`/admin/assingeddutytoemployee?empid=${dutyData.empId}&managerid=${dutyData.managerId || 1}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: dutyData.title, description: dutyData.description })
      });
    }
  },

  // Leaves
  leaves: {
    getAll: async (token) => {
      return apiCall('/admin/viewallleaveapplication', {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    apply: async (leaveData, empid, token) => {
      return apiCall(`/employee/applyleave?empid=${empid}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(leaveData)
      });
    },
    updateStatus: async (leaveId, status, token) => {
      return apiCall(`/manager/updateleavestatus?leaveid=${leaveId}&status=${status}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
    }
  }
};
