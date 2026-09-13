package com.emp.security;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Service
public class JWTUtilizer {
	
	private final String SECRET_KEY_STRING = "eyJhcGkta2V5ljogllYOTkpDdOV5NFltZ1JEZDUwcHFlM2hkdm.";
	private final SecretKey key = Keys.hmacShaKeyFor(SECRET_KEY_STRING.getBytes());
	
	//This Creates a empty map. We use this map to store custom information inside the JWT
	public String generateJWTToken(String username,String role) {
		Map<String, Object> mp = new HashMap<>();//we created a map to hold custom data that we want to include in the JWT.
		mp.put("username",username);//Username
		mp.put("role",role); //User Role(Admin,Manager,Employee)
		
		return Jwts.builder()
				.setClaims(mp)// Attaches you custom payload 
				.setSubject(username)// A general field for identify the token(it can be used for username) 
				.setIssuedAt(new Date()) // When the token was created
				.setExpiration(new Date(System.currentTimeMillis()+1000*60*60*2)) // when the token is going to expires 
				.signWith(key,SignatureAlgorithm.HS256) // secures the token we our secret key
				.compact(); // it is a final step to return the token as a string
	}
	
	//This create a map to store the result If token is valid
	public Map<String, String> validateToken (String token){
		Map<String, String> res = new HashMap<>();
		try {
			Claims c = Jwts.parserBuilder()// used to configure the parse
					.setSigningKey(key)// same key which used for generation(Secret Key that used to verify)
					.build()// it is going to build
					.parseClaimsJws(token)//it verifies and parses token
					.getBody();//returns the actual data inside the token
			res.put("username", c.get("username",String.class));
			res.put("role",c.get("role",String.class));
			res.put("code", "200");
		}
		catch (ExpiredJwtException e) {
			res.put("code", "401");
			res.put("error", "Token expired. Please login again");
			//res.put("code", e.getMessage());
		}
		return res;
		
		
	}

}
