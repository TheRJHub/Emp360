package com.emp.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Getter
@Setter
@ToString(exclude = {"employee", "manager"})
@Table(name="leave_table")
public class Leave {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	@Column(nullable = false)
	private LocalDate startDate;
	@Column(nullable = false)
	private LocalDate endDate;
	@Column(nullable = false)
	private String reason;
	@Column(nullable = false)
	private String status;
	
	@ManyToOne
	@JoinColumn(name="emp_id")
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties({"leave", "duty", "manager"})
	private Employee employee;
	
	@ManyToOne
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties({"employees", "dutiesAssigned"})
	private Manager manager;
	
	
	

}
