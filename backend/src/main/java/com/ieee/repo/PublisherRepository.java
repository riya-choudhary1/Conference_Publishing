package com.ieee.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ieee.model.FileData;

public interface PublisherRepository extends JpaRepository<FileData,Long> {
    
    // @Query(nativeQuery = true,  value ="SELECT COUNT(*) AS total, SUM(CASE WHEN stage = '4' THEN 1 ELSE 0 END) AS approved FROM file_data")
	// List<Object[]> fetchPaperCounts();

 
    // @Query(nativeQuery = true,  value ="select p.domain, count(*) as count from file_data p group by domain")
	// public List<Object[]> fetchDomainCount();
    
    @Query(nativeQuery = true,  value ="SELECT * FROM file_data where stage=3")
	List<FileData> findPapersByStageThree();

    @Query(nativeQuery = true,  value = "select * from file_data p where p.form_id = :FormId")
	FileData findByPId(String FormId);

    //For use admin also
    @Query(nativeQuery = true,  value ="SELECT COUNT(*) AS total, SUM(CASE WHEN stage = '4' THEN 1 ELSE 0 END) AS approved, SUM(CASE WHEN stage = '6' THEN 1 ELSE 0 END) AS rejected FROM file_data")
    List<Object[]> fetchPaperCounts();

    @Query(nativeQuery = true, value ="SELECT p.domain, " +
                                  "SUM(CASE WHEN p.stage IN ('0', '1', '2', '3') THEN 1 ELSE 0 END) AS inProgress, " +
                                  "SUM(CASE WHEN p.stage = '6' THEN 1 ELSE 0 END) AS rejected, " +
                                  "SUM(CASE WHEN p.stage = '4' THEN 1 ELSE 0 END) AS accepted " +
                                  "FROM file_data p " +
                                  "GROUP BY p.domain")
    List<Object[]> fetchDomainCount();




}
