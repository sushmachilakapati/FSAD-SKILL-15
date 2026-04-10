package com.klef.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.klef.entity.User;

@RestController
@RequestMapping("/admin")
public class AdminController {

	@PostMapping("/login")
public ResponseEntity<?> login(@RequestBody User user) {
	    if(user.getUsername().equals("admin") && user.getPassword().equals("123")) {
	        return ResponseEntity.ok(Map.of("success", true));
	    } else {
	        return ResponseEntity.ok(Map.of("success", false));
	    }
	}
    @DeleteMapping("/delete")
    public String deleteEmployee() {
        return "Employee Deleted (ADMIN only)";
    }
}