package com.ieee.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ieee.model.ReviewerAction;

public interface ReviewerActionRepository  extends JpaRepository<ReviewerAction, Long> {

    @Query(nativeQuery = true,  value ="SELECT * FROM reviewer_action r where r.form_id=:formId order by r.stage")
	public List<ReviewerAction> fetchReviewerData(String formId);

 
    
}
