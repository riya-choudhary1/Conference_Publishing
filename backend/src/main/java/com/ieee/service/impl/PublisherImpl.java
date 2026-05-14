package com.ieee.service.impl;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ieee.DTO.PaperDTO;
import com.ieee.model.FileData;
import com.ieee.model.ReviewerAction;

import com.ieee.repo.PublisherRepository;
import com.ieee.repo.ReviewerActionRepository;
import com.ieee.service.PublisherService;

@Service
public class PublisherImpl implements PublisherService {

	@Autowired
	private PublisherRepository publisherRepository;

	@Autowired
	private ReviewerActionRepository reviewerActionRepository;

	@Override
	public List<PaperDTO> FetchPaperCounts() {
		List<Object[]> objectsList = publisherRepository.fetchPaperCounts();
		List<PaperDTO> dtoList = new ArrayList<>();	
		// for (Object[] object : objectsList) {
		// 	System.out.println(Arrays.toString(object)); // Print the entire array
		// }
	

		if (!objectsList.isEmpty()) {
			objectsList.forEach((object) -> {
				PaperDTO paperdto = new PaperDTO();
				paperdto.setTotal(object[0] != null ? Long.parseLong(object[0].toString()) : null);
				paperdto.setApproved(object[1] != null ? Long.parseLong(object[1].toString()) : null);
				paperdto.setRejected(object[2] != null ? Long.parseLong(object[2].toString()) : null);// new for admin data 
				dtoList.add(paperdto);
			});
		}

		return dtoList;
	}

	@Override
	public List<PaperDTO> fetchDomainCount() {
		List<Object[]> objectsList = publisherRepository.fetchDomainCount();
		List<PaperDTO> dtoList = new ArrayList<>();
		System.err.println(" in service .................... ");
		for(Object[] obj:objectsList)
		{
			System.out.println(Arrays.toString(obj));
		}
		if (!objectsList.isEmpty()) {
			objectsList.forEach((object) -> {
				PaperDTO paperdto = new PaperDTO();
				paperdto.setDomain(object[0] != null ? object[0].toString() : null);
				paperdto.setCount(object[1] != null ? Long.parseLong(object[1].toString()) : null);
				paperdto.setInProgress(object[1] != null ? Long.parseLong(object[1].toString()) : null);// this is new add on 
				paperdto.setRejected(object[2] != null ? Long.parseLong(object[2].toString()) : null);// this is also new filed 
				paperdto.setApproved(object[3] != null ? Long.parseLong(object[3].toString()) : null);
				dtoList.add(paperdto);
			});
		}

		return dtoList;
	}

	@Override
	public List<ReviewerAction> fetchReviewerData(String pId) {
		String pid = pId;
		List<ReviewerAction> findDetails = reviewerActionRepository.fetchReviewerData(pid);
		// System.out.println(findDetails);
		return findDetails;
	}

	@Override
	public List<FileData> findPapersByStageThree() {
		List<FileData> findDetails = publisherRepository.findPapersByStageThree();
		System.out.println(findDetails);
		return findDetails;
	}

	@Override
	public FileData getDetailsBYPaperId(String formId) {
		// String formId = formId;
		FileData findDetails = publisherRepository.findByPId(formId);
		// System.out.println(findDetails);
		return findDetails;
	}

	@Override
	public FileData updatestageByPaperID(PaperDTO paperdto) {
		// FileData
		// findPaper=publisherRepository.findByPid(paperdto.getFormId().toString());
		FileData findPaper = publisherRepository.findByPId(paperdto.getFormId().toString());

		findPaper.setStage(paperdto.getStage());
		FileData dbPaper = publisherRepository.save(findPaper);
		System.err.println("  findPaper    " + findPaper);
		return dbPaper;
	}


}
