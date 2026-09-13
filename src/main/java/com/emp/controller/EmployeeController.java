package com.emp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.emp.model.Duty;
import com.emp.model.Employee;
import com.emp.model.Leave;
import com.emp.security.JWTUtilizer;
import com.emp.services.EmployeeService;
import com.emp.services.LeaveService;

@RestController
@RequestMapping("/employee")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class EmployeeController {

	@Autowired
	private JWTUtilizer jwtService;

	@Autowired
	private LeaveService leaveService;

	@Autowired
	private EmployeeService employeeService;

	private boolean isAuthorized(String authHeader, String... allowedRoles) {
		try {
			if (authHeader == null || !authHeader.startsWith("Bearer ")) {
				return false;
			}
			String token = authHeader.substring(7);
			String role = jwtService.validateToken(token).get("role");
			if (role == null) return false;
			for (String r : allowedRoles) {
				if (role.equalsIgnoreCase(r)) return true;
			}
			return false;
		} catch (Exception e) {
			return false;
		}
	}

	@PostMapping(value = "/addemployee", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<String> registerEmployeesMultipart(
			@RequestParam String name,
			@RequestParam String gender,
			@RequestParam int age,
			@RequestParam String designation,
			@RequestParam String department,
			@RequestParam double salary,
			@RequestParam String username,
			@RequestParam String email,
			@RequestParam String contact,
			@RequestParam(required = false) String password,
			@RequestParam(required = false) MultipartFile photo) {

		try {
			Employee emp = new Employee();
			emp.setName(name);
			emp.setGender(gender);
			emp.setAge(age);
			emp.setDesignation(designation);
			emp.setDepartmant(department);
			emp.setEmail(email);
			emp.setSalary(salary);
			emp.setContact(contact);
			emp.setUsername(username);
			emp.setPassword(password != null ? password : "password123");
			emp.setAccountstatus("Pending");
			emp.setRole("EMPLOYEE");
			if (photo != null && !photo.isEmpty()) {
				emp.setPhoto(photo.getBytes());
			} else {
				emp.setPhoto(new byte[0]);
			}

			return ResponseEntity.ok(employeeService.registerEmployee(emp));
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
		}
	}

	@PostMapping(value = "/register", consumes = MediaType.APPLICATION_JSON_VALUE)
	public ResponseEntity<String> registerEmployeeJson(@RequestBody Employee emp) {
		try {
			if (emp.getPhoto() == null) {
				emp.setPhoto(new byte[0]);
			}
			return ResponseEntity.ok(employeeService.registerEmployee(emp));
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
		}
	}

	@GetMapping("/viewprofile")
	public ResponseEntity<Employee> viewEmpProfile(@RequestParam Long empid,
			@RequestHeader(value = "Authorization", required = false) String authHeader) {
		Employee emp = employeeService.findById(empid);
		if (emp == null) {
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(emp);
	}

	@GetMapping("/viewduties")
	public ResponseEntity<List<Duty>> viewDuties(@RequestParam Long empid,
			@RequestHeader(value = "Authorization", required = false) String authHeader) {
		return ResponseEntity.ok(employeeService.ViewAssignedDuties(empid));
	}

	@PostMapping("/applyleave")
	public ResponseEntity<Leave> applyLeave(@RequestBody Leave leave, @RequestParam Long empid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "EMPLOYEE", "ADMIN", "MANAGER")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}

		Leave l = leaveService.applyLeaveByEmployee(leave, empid);
		return ResponseEntity.ok(l);
	}

	@GetMapping("/viewownleaves")
	public ResponseEntity<List<Leave>> viewOwnLeaves(@RequestParam Long empid,
			@RequestHeader("Authorization") String authHeader) {
		if (!isAuthorized(authHeader, "EMPLOYEE", "ADMIN", "MANAGER")) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
		}

		List<Leave> leave = leaveService.viewLeavesByEmployee(empid);
		return ResponseEntity.ok(leave);
	}
}
