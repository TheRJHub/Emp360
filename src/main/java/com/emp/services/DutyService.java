package com.emp.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emp.model.Admin;
import com.emp.model.Duty;
import com.emp.model.Employee;
import com.emp.model.Manager;
import com.emp.repositories.AdminRepository;
import com.emp.repositories.DutyRepository;
import com.emp.repositories.EmployeeRepository;
import com.emp.repositories.ManagerRepository;

@Service
public class DutyService {

	@Autowired
	private DutyRepository dutyRepository;

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private ManagerRepository managerRepository;

	@Autowired
	private AdminRepository adminRepository;

	public Duty assignedDutyByAdminToManager(Duty duty, Long managerId, int adminId) {
		if (managerId != null) {
			Manager manager = managerRepository.findById(managerId).orElse(null);
			duty.setManager(manager);
		}
		Admin admin = adminRepository.findById(adminId).orElse(null);
		duty.setAssignedByAdmin(admin);
		return dutyRepository.save(duty);
	}

	public Duty assignedDutyByManagerToEmployee(Duty duty, Long empid, Long managerid) {
		if (empid != null) {
			Employee emp = employeeRepository.findById(empid).orElse(null);
			duty.setEmployee(emp);
		}
		if (managerid != null) {
			Manager manager = managerRepository.findById(managerid).orElse(null);
			duty.setAssignedByManager(manager);
		}
		return dutyRepository.save(duty);
	}

	public List<Duty> viewAllDutiesofEmployee(Long eid) {
		return dutyRepository.findByEmployeeId(eid);
	}

	public List<Duty> viewDutiesAssignedByManager(Long mid) {
		return dutyRepository.findByAssignedByManager(mid);
	}

	public List<Duty> viewDutiesAssignedByAdmin(int id) {
		return dutyRepository.findByAssignedByAdmin(id);
	}

	public List<Duty> viewAllDuties() {
		return dutyRepository.findAll();
	}
}
