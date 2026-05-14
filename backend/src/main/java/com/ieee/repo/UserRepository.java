package com.ieee.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ieee.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    public User findByUsername(String username);

    List<User> findAllByUserRoles_Role_RoleName(String roleName);

    
}
