package com.emp.model;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name="employee_table")
@Getter
@Setter
@ToString(exclude = {"leave", "duty", "manager"})
public class Employee {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="emp_id")
	private Long id;
	@Column(name="emp_name",nullable = false)
	private String name;
	@Column(name="emp_gender",nullable = false)
	private String gender;
	@Column(name="emp_age",nullable = false)
	private int age;
	@Column(name="emp_designation",nullable = false)
	private String designation;
	@Column(name="emp_dept",nullable = false)
	private String departmant;
	@Column(name="emp_salary",nullable = false)
	private double salary;
	@Column(name="emp_email",nullable = false)
	private String email;
	@Column(name="emp_username",nullable = false)
	private String username;
	@Column(name="emp_password",nullable = false)
	private String password;
	@Column(name="emp_contact",nullable = false,unique = true)
	private String contact;
	@Column(name="emp_accountstatus",nullable = false)
	private String accountstatus;
	@Column(nullable=false)
	private String role;
	@Column(name = "emp_photo",nullable = false, columnDefinition = "LONGBLOB")
	private byte[] photo;
	
	
	@OneToMany(mappedBy = "employee",cascade = CascadeType.ALL)
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties("employee")
	private List<Leave> leave;
	
	@OneToMany(mappedBy = "employee",cascade = CascadeType.ALL)
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties("employee")
	private List<Duty> duty;
	
	@ManyToOne
	@JoinColumn(name="manager_id")
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties({"employees", "dutiesAssigned"})
	private Manager manager;

}
