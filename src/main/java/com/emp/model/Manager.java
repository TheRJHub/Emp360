package com.emp.model;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Getter
@Setter
@ToString(exclude = {"employees", "dutiesAssigned"})
@Table(name="manager_table")
public class Manager {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="manager_id")
	private Long id;
	@Column(name="manager_name",nullable = false)
	private String name;
	@Column(name="manager_username",nullable = false,unique = true)
	private String username;
	@Column(name="manager_email",nullable = false,unique = true)
	private String email;
	@Column(name="manager_password",nullable = false)
	private String password;
	@Column(name="manager_dept",nullable = false)
	private String department;
	@Column(name="manager_contact",nullable = false,unique = true)
	private String contact;
	
	@OneToMany(mappedBy = "manager", cascade = CascadeType.ALL)
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties("manager")
	private List<Employee> employees;
	
	@OneToMany(mappedBy = "assignedByManager",cascade = CascadeType.ALL)
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties("assignedByManager")
	private List<Duty> dutiesAssigned;
	

}
