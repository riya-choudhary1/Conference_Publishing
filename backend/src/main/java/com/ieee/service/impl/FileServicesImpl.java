package com.ieee.service.impl;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ieee.model.Author;
import com.ieee.model.FileData;
import com.ieee.model.Reviewer;
import com.ieee.model.User;
import com.ieee.repo.FileDataRepository;
import com.ieee.repo.UserRepository;
import com.ieee.service.AuthorService;
import com.ieee.service.EmailServices;
import com.ieee.service.FileServices;

@Service
public class FileServicesImpl implements FileServices {

    @Autowired
    private FileDataRepository filedataRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailServices emailService;

    @PersistenceContext
    private EntityManager entityManager;
    @Autowired
    private AuthorService authorService;

    @Override
    public void saveFile(FileData fileData) {
        filedataRepository.save(fileData);

    }

    @Override
    public List<FileData> getFilesByUser(User user) {
        return filedataRepository.findByUser(user);
    }

    @Override
    public long countFilesWithStage(Long stage) {

        return filedataRepository.countByStage(stage);
    }

    @Override
    public long countFilesByDomain(String domain) {

        return this.filedataRepository.countByDomain(domain);
    }

    @Override
    public long countByDomainAndStage(String domain, Long stage) {

        return this.filedataRepository.countByDomainAndStage(domain, stage);
    }

    @Override
    public List<FileData> findByFormId(String formId) {

        return filedataRepository.findByFormId(formId);
    }

    @Override
    public List<FileData> findAllFilesByDomain(String domain) {
        return filedataRepository.findByDomain(domain);
    }

    @Override
    public Page<FileData> getPaginatedFilesByDomainAndStageNot6(String domain, int page, int size) {
        return filedataRepository.findByDomainAndStageNot6(domain, PageRequest.of(page, size));
    }

    @Override
    public FileData saveFile(MultipartFile file, String title, String abstractText, String authorsJson, String domain) {
        FileData filedata = null;
        try {
            // Parse the authors JSON string into a list of Author objects
            ObjectMapper objectMapper = new ObjectMapper();
            List<Author> authors = objectMapper.readValue(authorsJson, new TypeReference<List<Author>>() {
            });

            // Define the directory where the file will be stored on the server
            String uploadDir = "C://Users//HP//Downloads//Conference Complete 8 Apr//Conference Complete 27//Conference Complete//Ieee-server//src//main//resources//static//pdf/";

            File directory = new File(uploadDir);
            if (!directory.exists()) {
                directory.mkdirs();
            }

            // Define the file path where the file will be saved
            String fileName = file.getOriginalFilename();
            String filePath = uploadDir + fileName;
            Path destPath = Paths.get(filePath);

            Files.copy(file.getInputStream(), destPath);

            // Save file details
            filedata = new FileData();
            filedata.setFileName(fileName);
            filedata.setFilePath(filePath);
            filedata.setTitle(title);
            filedata.setDomain(domain);
            filedata.setAbstracta(abstractText);
            filedata.setAuthors(authors);
            filedata.setStage(0L);

            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String currentUsername = authentication.getName();
            User user = userRepository.findByUsername(currentUsername);
            filedata.setUser(user);

            // Add Reviweer
            Reviewer reviewer = new Reviewer();
            reviewer.setFormId(filedata.getFormId());
            reviewer.setStage(filedata.getStage());
            reviewer.setFileData(filedata);
            reviewer.setTitle(filedata.getTitle());
            entityManager.persist(reviewer);

            // Save author details
            authorService.saveAuthors(authors);

            for (Author author : filedata.getAuthors()) {
                String to = author.getEmail();
                String subject = "New File Uploaded";
                String text = "Dear " + author.getName() + ".\nCRN No: " + user.getId()
                        + ",\n\nA new file has been uploaded.\nYour Application no is: "
                        + filedata.getFormId();
                emailService.sendEmailToAuthor(to, subject, text);
            }

        } catch (Exception e) {
            System.out.println(e);
        }
        return filedataRepository.save(filedata);
    }

   
    
}