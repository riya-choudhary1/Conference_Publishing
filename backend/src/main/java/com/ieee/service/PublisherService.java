package com.ieee.service;

import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;

import com.ieee.DTO.PaperDTO;
import com.ieee.model.FileData;
import com.ieee.model.ReviewerAction;
// import com.ieee.repo.PublisherRepository;

public interface PublisherService {

    public List<PaperDTO> FetchPaperCounts();

    public List<PaperDTO> fetchDomainCount();

    public List<FileData> findPapersByStageThree();

    public FileData getDetailsBYPaperId(String formId) ;

    public List<ReviewerAction> fetchReviewerData(String pId);

    public FileData updatestageByPaperID(PaperDTO paperdto);

    
}
