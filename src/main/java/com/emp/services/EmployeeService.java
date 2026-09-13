package com.emp.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emp.model.Duty;
import com.emp.model.Employee;
import com.emp.repositories.DutyRepository;
import com.emp.repositories.EmployeeRepository;

@Service
public class EmployeeService {

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private DutyRepository dutyRepository;

	public String registerEmployee(Employee emp) {
		if (emp.getAccountstatus() == null || emp.getAccountstatus().trim().isEmpty()) {
			emp.setAccountstatus("Pending");
		}
		if (emp.getRole() == null || emp.getRole().trim().isEmpty()) {
			emp.setRole("EMPLOYEE");
		}
		Employee saved = employeeRepository.save(emp);
		return "Employee Registered Successfully with ID: " + saved.getId();
	}

	public Employee findById(Long empid) {
		return employeeRepository.findById(empid).orElse(null);
	}

	public List<Duty> ViewAssignedDuties(Long empid) {
		return dutyRepository.findByEmployeeId(empid);
	}

	public Employee checkemplogin(String identifier, String password) {
		Employee employee = employeeRepository.findByUsernameAndPassword(identifier, password);
		if (employee == null) {
			employee = employeeRepository.findByEmailAndPassword(identifier, password);
		}
		return employee;
	}
}
