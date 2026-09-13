package com.emp.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.emp.model.Employee;
import com.emp.model.Manager;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long>{
	
	public List<Employee> findByNameContainingIgnoreCase(String name);
	public Employee findByUsernameAndPassword(String username, String password);
	public Employee findByEmailAndPassword(String email, String password);
	public Employee findByUsername(String username);
	public Employee findByEmail(String email);

}
