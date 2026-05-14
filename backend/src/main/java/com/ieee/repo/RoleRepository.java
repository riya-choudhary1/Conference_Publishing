package com.ieee.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ieee.model.Role;

public interface RoleRepository extends JpaRepository<Role,Long> {
}
