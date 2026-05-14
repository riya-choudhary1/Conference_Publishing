package com.ieee.service.impl;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.ieee.model.Reviewer;
import com.ieee.model.ReviewerAction;
import com.ieee.model.User;
import com.ieee.repo.ReviewerActionRepository;
import com.ieee.repo.ReviewerRepository;
import com.ieee.repo.UserRepository;
import com.ieee.service.ReviewerService;

@Service
public class ReviewerServiceImpl implements ReviewerService {

    @Autowired
    private ReviewerRepository reviewerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ReviewerActionRepository reviewerActionRepository;

    @Override
    public Reviewer findByFormId(String formId) {
        return reviewerRepository.findByFormId(formId);
    }

    // @Override
    // public Reviewer save(Reviewer reviewer) {
    // return reviewerRepository.save(reviewer);
    // }

    @Override
    public Reviewer save(String formId, Reviewer reviewerUpdate) {

        Reviewer reviewer = reviewerRepository.findByFormId(formId);
        reviewer.setFeedBack(reviewerUpdate.getFeedBack());
        reviewer.setMarks(reviewerUpdate.getMarks());
        reviewer.setStage(reviewerUpdate.getStage());

        String currentDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
        reviewer.setLastUpdateDate(currentDate);

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();
        User user = userRepository.findByUsername(currentUsername);
        reviewer.setReviewerId(user.getId());

        ReviewerAction reviewerAction = new ReviewerAction();
        reviewerAction.setFormId(reviewer);
        reviewerAction.setFeedBack(reviewer.getFeedBack());
        reviewerAction.setMarks(reviewer.getMarks());
        reviewerAction.setStage(reviewer.getStage());
        reviewerAction.setUpdate_date(reviewer.getLastUpdateDate());
        reviewerAction.setReviewerId(reviewer.getReviewerId());
        reviewerActionRepository.save(reviewerAction);

        return reviewerRepository.save(reviewer);
    }

}
