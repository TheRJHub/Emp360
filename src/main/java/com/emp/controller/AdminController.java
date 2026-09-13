package com.emp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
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
import com.emp.model.Manager;
import com.emp.security.JWTUtilizer;
import com.emp.services.AdminService;
import com.emp.services.DutyService;
import com.emp.services.ManagerService;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class AdminController {

	@Autowired
	private AdminService adminService;

	@Autowired
	private ManagerService managerService;

	@Autowired
	private DutyService dutyService;

	@Autowired
	private JWTUtilizer jwtService;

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

	@PostMapping("/addmanager")
	public ResponseEntity<String> addManager(@RequestBody Manager manager,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Admin privileges required");
		}
		Manager saved = adminService.addManager(manager);
		return ResponseEntity.ok("Manager Added Successfully with ID: " + saved.getId());
	}

	@GetMapping("/viewallmanagers")
	public ResponseEntity<List<Manager>> viewAllManagers(@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		return ResponseEntity.ok(adminService.viewAllManagers());
	}

	@GetMapping("/viewallemployees")
	public ResponseEntity<List<Employee>> viewAllEmployees(@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		return ResponseEntity.ok(adminService.viewAllEmployees());
	}

	@PutMapping("/assingeddutytomanager")
	public ResponseEntity<String> assignedDutyToManager(@RequestBody Duty duty,
			@RequestParam(required = false) Long managerid,
			@RequestParam(required = false, defaultValue = "1") Integer adminid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Admin privileges required");
		}
		dutyService.assignedDutyByAdminToManager(duty, managerid, adminid);
		return ResponseEntity.ok("Duty Assigned to Manager Successfully");
	}

	@PutMapping("/assingeddutytoemployee")
	public ResponseEntity<String> assignedDutyToEmployee(@RequestBody Duty duty,
			@RequestParam(required = false) Long empid,
			@RequestParam(required = false) Long managerid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Admin privileges required");
		}
		dutyService.assignedDutyByManagerToEmployee(duty, empid, managerid);
		return ResponseEntity.ok("Duty Assigned to Employee Successfully");
	}

	@PutMapping("/updateempaccstatus")
	public ResponseEntity<String> updateEmployeeAccountStatus(@RequestParam Long empid, @RequestParam String status,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Admin privileges required");
		}
		String message = managerService.updateEmployeeAccountStatus(empid, status.toUpperCase());
		return ResponseEntity.ok(message);
	}

	@GetMapping("/viewallleaveapplication")
	public ResponseEntity<List<Leave>> viewAllLeaveApplication(@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		List<Leave> leave = adminService.viewAllLeaveApplication();
		return ResponseEntity.ok(leave);
	}

	@DeleteMapping("/deleteemployee")
	public ResponseEntity<String> deleteEmployee(@RequestParam Long eid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Admin privileges required");
		}
		String res = adminService.deleteEmployee(eid);
		return ResponseEntity.ok(res);
	}

	@DeleteMapping("/deletemanager")
	public ResponseEntity<String> deleteManager(@RequestParam Long mid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied: Admin privileges required");
		}
		String res = adminService.deleteManager(mid);
		return ResponseEntity.ok(res);
	}

	@GetMapping("/viewemployeeduties")
	public ResponseEntity<List<Duty>> viewEmployeeAssignedDuties(@RequestParam Long eid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		List<Duty> duties = dutyService.viewAllDutiesofEmployee(eid);
		return ResponseEntity.ok(duties);
	}

	@GetMapping("/viewassingeddutiesbymanager")
	public ResponseEntity<List<Duty>> getDutiesAssignedByManager(@RequestParam Long mid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		List<Duty> duties = dutyService.viewDutiesAssignedByManager(mid);
		return ResponseEntity.ok(duties);
	}

	@GetMapping("/viewassingeddutiesbyadmin")
	public ResponseEntity<List<Duty>> getDutiesAssignedByAdmin(@RequestParam int id,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		List<Duty> duties = dutyService.viewDutiesAssignedByAdmin(id);
		return ResponseEntity.ok(duties);
	}

	@GetMapping("/managercount")
	public ResponseEntity<Long> getManagerCount(@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		return ResponseEntity.ok(adminService.managercount());
	}

	@GetMapping("/employeecount")
	public ResponseEntity<Long> getEmployeeCount(@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "ADMIN")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}
		return ResponseEntity.ok(adminService.employeecount());
	}
}
