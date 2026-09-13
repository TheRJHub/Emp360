package com.emp.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.emp.model.Duty;
import com.emp.model.Employee;

@Repository
public interface DutyRepository extends JpaRepository<Duty, Integer>{
	
	public List<Duty> findByEmployee(Employee employee);
	public List<Duty> findByEmployeeId(Long id);
	
	@Query("SELECT d FROM Duty d WHERE d.assignedByManager.id = :managerid")
	public List<Duty> findByAssignedByManager(@Param("managerid") Long managerid);
	
	@Query("SELECT d FROM Duty d WHERE d.assignedByAdmin.id = :adminid")
	public List<Duty> findByAssignedByAdmin(@Param("adminid") int adminid);
}
