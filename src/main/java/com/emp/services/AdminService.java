package com.emp.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emp.model.Admin;
import com.emp.model.Employee;
import com.emp.model.Leave;
import com.emp.model.Manager;
import com.emp.repositories.AdminRepository;
import com.emp.repositories.EmployeeRepository;
import com.emp.repositories.LeaveRepository;
import com.emp.repositories.ManagerRepository;

@Service
public class AdminService {

	@Autowired
	private AdminRepository adminRepository;

	@Autowired
	private ManagerRepository managerRepository;

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private LeaveRepository leaveRepository;

	public Manager addManager(Manager manager) {
		return managerRepository.save(manager);
	}

	public List<Manager> viewAllManagers() {
		return managerRepository.findAll();
	}

	public List<Employee> viewAllEmployees() {
		return employeeRepository.findAll();
	}

	public List<Leave> viewAllLeaveApplication() {
		return leaveRepository.findAll();
	}

	public String deleteEmployee(Long eid) {
		if (employeeRepository.existsById(eid)) {
			employeeRepository.deleteById(eid);
			return "Employee with ID: " + eid + " Deleted Successfully";
		}
		return "Employee with ID: " + eid + " not found";
	}

	public String deleteManager(Long mid) {
		if (managerRepository.existsById(mid)) {
			managerRepository.deleteById(mid);
			return "Manager with ID: " + mid + " Deleted Successfully";
		}
		return "Manager with ID: " + mid + " not found";
	}

	public Long managercount() {
		return managerRepository.count();
	}

	public Long employeecount() {
		return employeeRepository.count();
	}

	public Admin checkadminlogin(String identifier, String password) {
		Admin admin = adminRepository.findByUsernameAndPassword(identifier, password);
		if (admin == null) {
			admin = adminRepository.findByEmailAndPassword(identifier, password);
		}
		return admin;
	}
}
