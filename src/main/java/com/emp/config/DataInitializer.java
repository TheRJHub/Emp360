package com.emp.config;

import java.time.LocalDate;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.emp.model.Admin;
import com.emp.model.Duty;
import com.emp.model.Employee;
import com.emp.model.Leave;
import com.emp.model.Manager;
import com.emp.repositories.AdminRepository;
import com.emp.repositories.DutyRepository;
import com.emp.repositories.EmployeeRepository;
import com.emp.repositories.LeaveRepository;
import com.emp.repositories.ManagerRepository;

@Component
public class DataInitializer implements CommandLineRunner {

	@Autowired
	private AdminRepository adminRepository;

	@Autowired
	private ManagerRepository managerRepository;

	@Autowired
	private EmployeeRepository employeeRepository;

	@Autowired
	private DutyRepository dutyRepository;

	@Autowired
	private LeaveRepository leaveRepository;

	@Override
	public void run(String... args) throws Exception {
		// 1. Seed Admin
		Admin admin = null;
		if (adminRepository.count() == 0) {
			admin = new Admin();
			admin.setUsername("admin");
			admin.setPassword("admin123");
			admin.setEmail("admin@emp360.com");
			admin = adminRepository.save(admin);
			System.out.println(">>> Seeded Admin: admin / admin123");
		} else {
			admin = adminRepository.findAll().get(0);
		}

		// 2. Seed Managers
		Manager mgr1 = null;
		if (managerRepository.count() == 0) {
			mgr1 = new Manager();
			mgr1.setName("Marcus Vance");
			mgr1.setUsername("manager1");
			mgr1.setPassword("manager123");
			mgr1.setEmail("marcus.vance@emp360.com");
			mgr1.setDepartment("Engineering");
			mgr1.setContact("+1-555-0142");
			mgr1 = managerRepository.save(mgr1);

			Manager mgr2 = new Manager();
			mgr2.setName("Elena Rostova");
			mgr2.setUsername("manager2");
			mgr2.setPassword("manager123");
			mgr2.setEmail("elena.rostova@emp360.com");
			mgr2.setDepartment("Human Resources");
			mgr2.setContact("+1-555-0198");
			managerRepository.save(mgr2);
			System.out.println(">>> Seeded Managers: manager1 & manager2 / manager123");
		} else {
			mgr1 = managerRepository.findAll().get(0);
		}

		// 3. Seed Employees
		if (employeeRepository.count() == 0) {
			Employee emp1 = new Employee();
			emp1.setName("John Doe");
			emp1.setUsername("john_doe");
			emp1.setPassword("john123");
			emp1.setEmail("john.doe@emp360.com");
			emp1.setContact("+1-555-0211");
			emp1.setGender("Male");
			emp1.setAge(29);
			emp1.setDesignation("Senior Fullstack Developer");
			emp1.setDepartmant("Engineering");
			emp1.setSalary(92000.0);
			emp1.setAccountstatus("Accepted");
			emp1.setRole("EMPLOYEE");
			emp1.setPhoto(new byte[0]);
			emp1.setManager(mgr1);
			emp1 = employeeRepository.save(emp1);

			Employee emp2 = new Employee();
			emp2.setName("Sarah Connor");
			emp2.setUsername("sarah_connor");
			emp2.setPassword("sarah123");
			emp2.setEmail("sarah.c@emp360.com");
			emp2.setContact("+1-555-0244");
			emp2.setGender("Female");
			emp2.setAge(32);
			emp2.setDesignation("Lead Cloud Architect");
			emp2.setDepartmant("Cloud Infrastructure");
			emp2.setSalary(115000.0);
			emp2.setAccountstatus("Accepted");
			emp2.setRole("EMPLOYEE");
			emp2.setPhoto(new byte[0]);
			emp2.setManager(mgr1);
			emp2 = employeeRepository.save(emp2);

			Employee emp3 = new Employee();
			emp3.setName("Alex Mercer");
			emp3.setUsername("alex_mercer");
			emp3.setPassword("alex123");
			emp3.setEmail("alex.m@emp360.com");
			emp3.setContact("+1-555-0377");
			emp3.setGender("Male");
			emp3.setAge(26);
			emp3.setDesignation("UI/UX Product Designer");
			emp3.setDepartmant("Product Design");
			emp3.setSalary(78000.0);
			emp3.setAccountstatus("Pending");
			emp3.setRole("EMPLOYEE");
			emp3.setPhoto(new byte[0]);
			emp3.setManager(mgr1);
			employeeRepository.save(emp3);

			Employee emp4 = new Employee();
			emp4.setName("Priya Sharma");
			emp4.setUsername("priya_sharma");
			emp4.setPassword("priya123");
			emp4.setEmail("priya.s@emp360.com");
			emp4.setContact("+1-555-0488");
			emp4.setGender("Female");
			emp4.setAge(28);
			emp4.setDesignation("Talent Acquisition Specialist");
			emp4.setDepartmant("Human Resources");
			emp4.setSalary(71000.0);
			emp4.setAccountstatus("Accepted");
			emp4.setRole("EMPLOYEE");
			emp4.setPhoto(new byte[0]);
			employeeRepository.save(emp4);

			// 4. Seed sample duties
			Duty d1 = new Duty();
			d1.setTitle("Implement OAuth2 JWT Refresh Pipeline");
			d1.setDescription("Set up automated refresh token rotation and token blacklisting for enhanced security.");
			d1.setEmployee(emp1);
			d1.setAssignedByManager(mgr1);
			dutyRepository.save(d1);

			Duty d2 = new Duty();
			d2.setTitle("Migrate Kubernetes Ingress Controllers");
			d2.setDescription("Update helm chart manifests to migrate from standard ingress to Traefik v3 API gateway.");
			d2.setEmployee(emp2);
			d2.setAssignedByAdmin(admin);
			dutyRepository.save(d2);

			// 5. Seed sample leaves
			Leave l1 = new Leave();
			l1.setStartDate(LocalDate.now().plusDays(2));
			l1.setEndDate(LocalDate.now().plusDays(5));
			l1.setReason("Annual family vacation trip to Banff.");
			l1.setStatus("Pending");
			l1.setEmployee(emp1);
			leaveRepository.save(l1);

			Leave l2 = new Leave();
			l2.setStartDate(LocalDate.now().minusDays(10));
			l2.setEndDate(LocalDate.now().minusDays(8));
			l2.setReason("Medical dental appointment recovery.");
			l2.setStatus("Approved");
			l2.setEmployee(emp2);
			leaveRepository.save(l2);

			System.out.println(">>> Seeded initial Employees, Duties, and Leaves for Emp360!");
		}
	}
}
