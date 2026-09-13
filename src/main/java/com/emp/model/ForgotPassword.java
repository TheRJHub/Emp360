package com.emp.model;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@ToString
public class ForgotPassword {
	
	private String email;
	private String newPassword;

}
