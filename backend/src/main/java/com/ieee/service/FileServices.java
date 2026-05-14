package com.ieee.service;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.web.multipart.MultipartFile;

import com.ieee.model.FileData;
import com.ieee.model.User;

public interface FileServices {
    public void saveFile(FileData filedata);

    public FileData saveFile( MultipartFile file,String title,String abstractText,String authorsJson,String domain);
    List<FileData> getFilesByUser(User user);

    public long countFilesWithStage(Long stage);

    public long countFilesByDomain(String domain);

    public long countByDomainAndStage(String domain, Long stage);
     
    public List<FileData> findByFormId(String formId);

   
    List<FileData> findAllFilesByDomain(String domain);

    public Page<FileData> getPaginatedFilesByDomainAndStageNot6(String domain, int page, int size);


}