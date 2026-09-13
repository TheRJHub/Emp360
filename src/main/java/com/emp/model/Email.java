package com.emp.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Getter
@Setter
@ToString
@Table(name = "email_table")
public class Email {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	@Column(nullable = false)
	private String receipent;
	@Column(nullable = false)
	private String Subject;
	@Column(nullable = false, length = 1000)
	private String message;
	@Column(nullable = false)
	private LocalDateTime sentAt;
	@Column(nullable = false)
	private String status;

}
