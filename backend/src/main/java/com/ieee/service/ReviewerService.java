package com.ieee.service;

import com.ieee.model.Reviewer;

public interface ReviewerService {

    public  Reviewer findByFormId(String  formId);

    public Reviewer save(String formId,Reviewer reviewer);
    
} 