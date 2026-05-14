package com.ieee.controller;

import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ieee.DTO.PaperDTO;
import com.ieee.model.FileData;
import com.ieee.model.ReviewerAction;
import com.ieee.service.PublisherService;

@RestController
@RequestMapping("/publisher")
@CrossOrigin("*")
public class Publisher {

	@Autowired
	private PublisherService publisherService;

	// ----------------------------------------Written by Tanisha-----------------------------------------
	@GetMapping("/app")
	public List<PaperDTO> fetchPaperCounts() {
		List<PaperDTO> findApplicationsCount = new ArrayList<>();
		findApplicationsCount = publisherService.FetchPaperCounts();
		return findApplicationsCount;
	}
	// With help of this count admin dashboard total
	@GetMapping("/counts")
	public List<PaperDTO> fetchDomainCount() {
		System.out.println(" in controller    ");
		List<PaperDTO> findDomains = new ArrayList<>();
		findDomains = publisherService.fetchDomainCount();
		return findDomains;
	}

	@PostMapping("/updatestageByPaperID")
	public FileData updatestageByPaperID(@RequestBody PaperDTO paperdto) {
		// System.err.println(" getDetailsBYPaperId called "+pId);
		return publisherService.updatestageByPaperID(paperdto);
	}

	@GetMapping("/list")
	public List<FileData> findPapersByStageThree() {
		// System.err.println(" getDetailsBYPaperId called "+pId);
		return publisherService.findPapersByStageThree();
	}

	@GetMapping("/getDetailsBYPaperId/{pId}")
	public FileData getDetailsBYPaperId(@PathVariable("pId") String pId) {
		// System.err.println(" getDetailsBYPaperId called "+pId);
		return publisherService.getDetailsBYPaperId(pId);
	}

	@GetMapping("/getDetails/{pId}")
	public List<ReviewerAction> fetchReviewerData(@PathVariable("pId") String pId) {
		// System.err.println(" getDetailsBYPaperId called "+pId);
		return publisherService.fetchReviewerData(pId);
	}

}
