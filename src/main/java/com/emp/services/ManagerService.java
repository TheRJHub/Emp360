package com.emp.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emp.model.Employee;
import com.emp.model.Manager;
import com.emp.repositories.EmployeeRepository;
import com.emp.repositories.ManagerRepository;

@Service
public class ManagerService {

	@Autowired
	private ManagerRepository managerRepository;

	@Autowired
	private EmployeeRepository employeeRepository;

	public List<Employee> viewAllEmployees() {
		return employeeRepository.findAll();
	}

	public String updateEmployeeAccountStatus(Long empid, String status) {
		Optional<Employee> optionalEmp = employeeRepository.findById(empid);
		if (optionalEmp.isPresent()) {
			Employee emp = optionalEmp.get();
			emp.setAccountstatus(status);
			employeeRepository.save(emp);
			return "Employee Account Status updated to: " + status;
		}
		return "Employee with ID: " + empid + " not found";
	}

	public Manager checkmanagerlogin(String identifier, String password) {
		Manager manager = managerRepository.findByUsernameAndPassword(identifier, password);
		if (manager == null) {
			manager = managerRepository.findByEmailAndPassword(identifier, password);
		}
		return manager;
	}

	public Manager findById(Long managerid) {
		return managerRepository.findById(managerid).orElse(null);
	}
}
