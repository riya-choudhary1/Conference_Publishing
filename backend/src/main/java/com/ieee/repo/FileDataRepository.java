package com.ieee.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ieee.model.FileData;
import com.ieee.model.User;



public interface FileDataRepository extends JpaRepository <FileData,Long>{
    List<FileData> findByUser(User user);

     long countByStage(Long stage);
     
     long countByDomain(String domain);

     long countByDomainAndStage(String domain, Long stage);

     List<FileData> findByFormId(String formId);

      @Query("SELECT f FROM FileData f WHERE f.domain = ?1 AND f.stage <> 6")
    Page<FileData> findByDomainAndStageNot6(String domain, Pageable pageable);
     
  
    @Query("SELECT f FROM FileData f WHERE f.domain = ?1 AND f.stage IN (0, 1, 2)")
    List<FileData> findByDomain(String domain);

    
    

     



}
