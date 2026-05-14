package com.ieee.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ieee.model.Author;
import com.ieee.repo.AuthorRepository;
import com.ieee.service.AuthorService;
@Service
public class AuthorServiceImpl implements AuthorService {
    @Autowired
    private AuthorRepository authorRepository;

    @Override
    public void saveAuthors(List<Author> authors) {
        authorRepository.saveAll(authors);
    }
    
}
