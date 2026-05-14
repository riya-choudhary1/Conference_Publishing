package com.ieee.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ieee.model.Author;

public interface AuthorRepository extends JpaRepository<Author,Long> {
    
}
