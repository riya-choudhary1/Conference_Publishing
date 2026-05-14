package com.ieee.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ieee.helper.UserFoundException;
import com.ieee.model.User;
import com.ieee.model.UserRole;
import com.ieee.repo.RoleRepository;
import com.ieee.repo.UserRepository;
import com.ieee.service.UserService;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    // creating user
    @Override
    public User createUser(User user, Set<UserRole> userRoles) throws Exception {

        User local = this.userRepository.findByUsername(user.getUsername());
        if (local != null) {
            System.out.println("User is already there !!");
            throw new UserFoundException();
        } else {
            // user create
            for (UserRole ur : userRoles) {
                roleRepository.save(ur.getRole());
            }

            user.getUserRoles().addAll(userRoles);
            local = this.userRepository.save(user);

        }

        return local;
    }

    // getting user by username
    @Override
    public User getUser(String username) {
        return this.userRepository.findByUsername(username);
    }

    // delete user by user id
    @Override
    public void deleteUser(Long userId) {
        this.userRepository.deleteById(userId);
    }

    // get all user
    // @Override
    // public List<User> getAllUsers() {
    //     return userRepository.findAll();
    // }

    @Override
    public User createUserR(User user, Set<UserRole> userRoles) throws Exception {

        User local = this.userRepository.findByUsername(user.getUsername());
        if (local != null) {
            System.out.println("User is already there !!");
            throw new UserFoundException();
        } else {
            user.setApproved(false);
            // user create
            for (UserRole ur : userRoles) {
                roleRepository.save(ur.getRole());
            }

            user.getUserRoles().addAll(userRoles);
            local = this.userRepository.save(user);

        }

        return local;
    }

    @Override
    public void approveUser(Long userId) {
        // TODO Auto-generated method stub
        Optional<User> optionalUser = userRepository.findById(userId);
        optionalUser.ifPresent(user -> {
            user.setApproved(true);
            userRepository.save(user);
        });
    }

    @Override
    public List<User> getAllReviewers() {
        return userRepository.findAllByUserRoles_Role_RoleName("REVIEWER");

    }

    @Override
    public List<User> getUser() {

        return userRepository.findAllByUserRoles_Role_RoleName("USER");
    }
    

}
