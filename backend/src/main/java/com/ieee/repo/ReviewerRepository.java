package com.ieee.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ieee.model.Reviewer;
import java.util.List;


public interface ReviewerRepository extends JpaRepository<Reviewer,String> {
    
   public Reviewer findByFormId(String formId);
}
