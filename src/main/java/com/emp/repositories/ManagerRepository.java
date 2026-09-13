package com.emp.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.emp.model.Manager;

@Repository
public interface ManagerRepository extends JpaRepository<Manager, Long> {
	
	public Manager findByUsernameAndPassword(String Username, String Password);
	public Manager findByEmailAndPassword(String email, String password);
	public Manager findByUsername (String username);
	public Manager findByEmail(String email);
}
