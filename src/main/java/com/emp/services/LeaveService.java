package com.emp.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emp.model.Employee;
import com.emp.model.Leave;
import com.emp.model.Manager;
import com.emp.repositories.EmployeeRepository;
import com.emp.repositories.LeaveRepository;
import com.emp.repositories.ManagerRepository;

@Service
public class LeaveService {

	@Autowired
	private LeaveRepository leaveRepository;

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private ManagerRepository managerRepository;

	public Leave applyLeaveByEmployee(Leave leave, Long empid) {
		Employee employee = employeeRepository.findById(empid).orElse(null);
		leave.setEmployee(employee);
		if (leave.getStatus() == null || leave.getStatus().trim().isEmpty()) {
			leave.setStatus("Pending");
		}
		return leaveRepository.save(leave);
	}

	public Leave applyLeaveByManager(Leave leave, Long managerid) {
		Manager manager = managerRepository.findById(managerid).orElse(null);
		leave.setManager(manager);
		if (leave.getStatus() == null || leave.getStatus().trim().isEmpty()) {
			leave.setStatus("Pending");
		}
		return leaveRepository.save(leave);
	}

	public List<Leave> viewLeavesByManager(Long managerid) {
		return leaveRepository.findByManagerId(managerid);
	}

	public List<Leave> viewLeavesByEmployee(Long empid) {
		return leaveRepository.findByEmployeeId(empid);
	}

	public List<Leave> viewAllLeaves() {
		return leaveRepository.findAll();
	}

	public String updateLeaveStatus(int leaveid, String status) {
		Optional<Leave> optionalLeave = leaveRepository.findById(leaveid);
		if (optionalLeave.isPresent()) {
			Leave leave = optionalLeave.get();
			leave.setStatus(status);
			leaveRepository.save(leave);
			return "Leave Status Updated Successfully to: " + status;
		}
		return "Leave Application with ID: " + leaveid + " not found";
	}
}
