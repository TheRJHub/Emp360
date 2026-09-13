package com.emp.model;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString(exclude = {"employee", "assignedByManager", "manager"})
@Table(name="duty_table")
public class Duty {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	@Column(nullable = false)
	private String title;
	@Column(nullable = false,length = 3000)
	private String description;
	
	@ManyToOne
	@JoinColumn(name="emp_id")
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties({"leave", "duty", "manager"})
	private Employee employee;
	
	@ManyToOne
	@JoinColumn(name="assignedByManager")
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties({"employees", "dutiesAssigned"})
	private Manager assignedByManager;
	
	@ManyToOne
	@JoinColumn(name="assignedByAdmin")
	private Admin assignedByAdmin;
	
	@ManyToOne
	@JoinColumn(name="manager_id")
	@com.fasterxml.jackson.annotation.JsonIgnoreProperties({"employees", "dutiesAssigned"})
	private Manager manager;

}
