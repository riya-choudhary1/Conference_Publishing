package com.ieee.service;

import java.util.List;
import java.util.Set;

import com.ieee.model.User;
import com.ieee.model.UserRole;

public interface UserService {

    //creating user
    public User createUser(User user, Set<UserRole> userRoles) throws Exception;

    // Creating Reviewer 
    public User createUserR(User user,Set<UserRole> userRoles)throws Exception;

    //get user by username
    public User getUser(String username);

    //delete user by id
    public void deleteUser(Long userId);

    public void approveUser(Long userId);
    // get full user by username
    // public List<User> getAllUsers();
    
    public List<User> getAllReviewers();

    public List<User> getUser();
}
