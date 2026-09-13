package com.emp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.emp.model.Duty;
import com.emp.model.Employee;
import com.emp.model.Leave;
import com.emp.security.JWTUtilizer;
import com.emp.services.DutyService;
import com.emp.services.LeaveService;
import com.emp.services.ManagerService;

@RestController
@RequestMapping("/manager")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class ManagerController {

	@Autowired
	private ManagerService managerService;

	@Autowired
	private DutyService dutyService;

	@Autowired
	private JWTUtilizer jwtService;

	@Autowired
	private LeaveService leaveService;

	private boolean isAuthorized(String authHeader, String expectedRole) {
		try {
			if (authHeader == null || !authHeader.startsWith("Bearer ")) {
				return false;
			}
			String token = authHeader.substring(7);
			String role = jwtService.validateToken(token).get("role");
			return role != null && role.equalsIgnoreCase(expectedRole);
		} catch (Exception e) {
			return false;
		}
	}

	@GetMapping("/viewallemployees")
	public ResponseEntity<List<Employee>> viewAllEmployees(@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "MANAGER") && !isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		return ResponseEntity.ok(managerService.viewAllEmployees());
	}

	@PutMapping("/updateempaccstatus")
	public ResponseEntity<String> updateEmployeeAccountStatus(@RequestParam Long empid, @RequestParam String status,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "MANAGER") && !isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Manager privileges required");
		}
		String message = managerService.updateEmployeeAccountStatus(empid, status.toUpperCase());
		return ResponseEntity.ok(message);
	}

	@PostMapping("/applyleave")
	public ResponseEntity<Leave> applyLeave(@RequestBody Leave leave, @RequestParam Long managerid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "MANAGER")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		Leave l = leaveService.applyLeaveByManager(leave, managerid);
		return ResponseEntity.ok(l);
	}

	@GetMapping("/viewownleaves")
	public ResponseEntity<List<Leave>> viewOwnLeaves(@RequestParam Long managerid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "MANAGER")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		List<Leave> leave = leaveService.viewLeavesByManager(managerid);
		return ResponseEntity.ok(leave);
	}

	@PutMapping("/updateleavestatus")
	public ResponseEntity<String> updateLeaveStatus(@RequestHeader("Authorization") String authHeader,
			@RequestParam int leaveid, @RequestParam String status) {
		if (!isAuthorized(authHeader, "MANAGER") && !isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Manager privileges required");
		}
		String result = leaveService.updateLeaveStatus(leaveid, status);
		return ResponseEntity.ok(result);
	}

	@PostMapping("/assingeddutytoemp")
	public ResponseEntity<String> assignedDutyToEmployee(@RequestBody Duty duty, @RequestParam Long managerid,
			@RequestParam Long empid, @RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "MANAGER") && !isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Manager privileges required");
		}
		dutyService.assignedDutyByManagerToEmployee(duty, empid, managerid);
		return ResponseEntity.ok("Duty Assigned to Employee Successfully");
	}

	@GetMapping("/viewassingedduties")
	public ResponseEntity<List<Duty>> viewAssignedDuties(@RequestParam Long managerid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "MANAGER") && !isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		List<Duty> duties = dutyService.viewDutiesAssignedByManager(managerid);
		return ResponseEntity.ok(duties);
	}
}
