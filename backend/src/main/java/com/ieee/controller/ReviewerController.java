package com.ieee.controller;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ieee.model.*;
import com.ieee.service.ReviewerService;

import com.ieee.service.UserService;

@RestController
@RequestMapping("/reviewer")
@CrossOrigin("*")
public class ReviewerController {

    @Autowired
    private UserService userService;

    @Autowired
    private ReviewerService reviewerService;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    // -------------------------wrriten by Sudeep-----------------------------
    // Create Reviewer
    @PostMapping("/")
    public User createUserR(@RequestBody User user) throws Exception {
        user.setPassword(this.bCryptPasswordEncoder.encode(user.getPassword()));

        Set<UserRole> roles = new HashSet<>();

        Role role = new Role();
        role.setRoleId(3L);
        role.setRoleName("REVIEWER");

        UserRole userRole = new UserRole();
        userRole.setUser(user);
        userRole.setRole(role);

        roles.add(userRole);

        return this.userService.createUser(user, roles);

    }

    // Approve reviewer
    @PostMapping("/approve/{userId}")
    public ResponseEntity<String> approveReviewer(@PathVariable Long userId) {
        try {
            userService.approveUser(userId);
            return ResponseEntity.ok("Reviewer approved successfully!");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error approving reviewer");
        }
    }

    // Get all reviewer
    @GetMapping("/all")
    public ResponseEntity<List<User>> getAllReviewers() {
        try {
            List<User> reviewers = userService.getAllReviewers();
            return ResponseEntity.ok(reviewers);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // update form (Check form by reviewer)
    @PutMapping("/update/{formId}")
    public ResponseEntity<?> reviewerFormCheak(@PathVariable("formId") String formId,
            @RequestBody Reviewer reviewerUpdate) {
        try {
            return ResponseEntity.ok(reviewerService.save(formId, reviewerUpdate));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error updating reviewer");
        }
    }
    // ----------------------------------------------------------
}