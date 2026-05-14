package com.ieee.controller;

import com.ieee.model.FileData;
import com.ieee.model.ThreadResponse;
import com.ieee.model.User;
import com.ieee.repo.UserRepository;
import com.ieee.service.FileServices;
import com.ieee.service.RoundRobinScheduler;
import com.ieee.service.ThreadExampleShe;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@CrossOrigin("*")
public class fileController {

    @Autowired
    private FileServices fileServices;

    @Autowired
    UserRepository userRepository;

    @PersistenceContext
    private EntityManager entityManager;

    private Queue<Long> taskQueue = new LinkedList<>(); // Queue to store file IDs
    private List<Long> containerList = new ArrayList<>(); // List for Container IDs
    private List<Long> vmList = new ArrayList<>(); // List for VM IDs
    private boolean assignToContainerList = true; // Flag for round-robin assignment

    // ---------------------Written by Sudeep---------------------------------
    @GetMapping("/getfiles")
    public ResponseEntity<List<FileData>> getAllFiles() {
        // Retrieve the currently authenticated user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();
        // Retrieve the user from the repository
        User currentUser = userRepository.findByUsername(currentUsername);
        // Get files associated with the current user
        List<FileData> files = fileServices.getFilesByUser(currentUser);
        return ResponseEntity.ok(files);
    }

    // Upload pdf file
    @Transactional
    @PostMapping("/upload-file")
    public ResponseEntity<?> uploadFile(@RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam("abstract") String abstractText,
            @RequestParam("authors") String authorsJson,
            @RequestParam("domain") String domain) {

        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("Please select a file");
            }
            return ResponseEntity.ok(fileServices.saveFile(file, title, abstractText, authorsJson, domain));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error uploading file");
        }
    }

    // This give total number of file based on given stage
    @GetMapping("files/count/{stage}")
    public long countFilesWithStage(@PathVariable Long stage) {
        // count files with the given stage
        return fileServices.countFilesWithStage(stage);
    }

    // this is only for domain total appilcation
    @GetMapping("/files/domain/{domain}")
    public ResponseEntity<Long> countFilesByDomain(@PathVariable("domain") String domain) {
        // count files by domain
        long fileCount = fileServices.countFilesByDomain(domain);
        // Check if fileCount is not -1
        if (fileCount != -1) {
            // Return the count with status 200 OK
            return ResponseEntity.ok(fileCount);
        } else {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // domain and stage
    @GetMapping("/domain/{domain}/stage/{stage}")
    public ResponseEntity<Long> countFilesByDomainAndStage(@PathVariable String domain, @PathVariable Long stage) {
        // Count files by domain and stage
        long fileCount = fileServices.countByDomainAndStage(domain, stage);

        // Check if the count is successful
        if (fileCount != -1) {
            return ResponseEntity.ok(fileCount);
        } else {
            // Return 500 Internal Server Error if count fails
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // Get file using file name for show in front end
    @GetMapping("/files/{fileName}")
    public ResponseEntity<Resource> getFile(@PathVariable String fileName) throws IOException {
        String uploadDir = "C://Users//HP//Downloads//Conference Complete 8 Apr//Conference Complete 27//Conference Complete//Ieee-server//src//main//resources//static//pdf/";
        Path filePath = Paths.get(uploadDir, fileName);

        byte[] fileContent = Files.readAllBytes(filePath);
        ByteArrayResource resource = new ByteArrayResource(fileContent);

        HttpHeaders headers = new HttpHeaders();
        headers.add(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=" + fileName);

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(resource);
    }

    @GetMapping("/filesById/{formId}")
    public List<FileData> getFormById(@PathVariable("formId") String formId) {
        return fileServices.findByFormId(formId);
    }

    // pagination
    @GetMapping("/files/paginated-by-domain")
    public ResponseEntity<Page<FileData>> getPaginatedFilesByDomainAndStageNot6(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam String domain) {
        try {
            Page<FileData> filePage = fileServices.getPaginatedFilesByDomainAndStageNot6(domain, page, size);
            return ResponseEntity.ok(filePage);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    // ----------------------------- Written by Hitesh--------------------------------------------

    // get all files for reviewer according to domain
    @GetMapping("/allFiles")
    public List<FileData> getAllFileDatas() {
        // Retrieve the currently authenticated user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();
        // Retrieve the user from the repository
        User currentUser = userRepository.findByUsername(currentUsername);
        // Get the domain of the logged-in user
        String userDomain = currentUser.getDomain();
        // Retrieve all files associated with the domain of the logged-in user
        List<FileData> files = fileServices.findAllFilesByDomain(userDomain);
        // Store file IDs in the task queue
        for (FileData file : files) {
            taskQueue.offer(file.getId());
        }
        return files;
    }


   @GetMapping("/assignFiles")
    public List<List<Long>> assignFiles() {
        // Process files from the task queue and assign them to Container list or VM list
        Long fileId = taskQueue.poll(); // Get the next file ID from the queue
        if (fileId != null) {
            // Assign file to either Container list or VM list based on round-robin algorithm
            if (assignToContainerList) {
                containerList.add(fileId);
            } else {
                vmList.add(fileId);
            }
            assignToContainerList = !assignToContainerList; // Toggle the flag for next assignment
        }
        // Return both Container list and VM list
        List<List<Long>> result = new ArrayList<>();
        result.add(containerList);
        result.add(vmList);
        return result;
    }



    //Thread Implementation
    @Autowired
    private ThreadExampleShe threadExampleShe;

    @Autowired
    private RoundRobinScheduler roundRobinScheduler;

    @GetMapping("/threads")
    public ThreadResponse getThreads() {
        ThreadResponse response = new ThreadResponse();
        response.setThreadDataList(threadExampleShe.getThreadDataList());
        response.setVmList(roundRobinScheduler.getVmList());
        response.setContainerList(roundRobinScheduler.getContainerList());
        System.out.println(response);
        return response;
      
    }


    public List<FileData> runMultipleTimes() {
        int numberOfTimes = 5; // Change this value to run the code multiple times as needed
        List<FileData> employees = new ArrayList<>();

        for (int i = 0; i < numberOfTimes; i++) {
            employees = getAllFileDatas();
            // Perform any additional operations if needed
        }
        return employees;
    }

    // Get Files by user id

    @GetMapping("/file/{userId}")
    public ResponseEntity<List<FileData>> getPapersByUserId(@PathVariable("userId") Long userId) {
    // Find the user by user ID
    Optional<User> userOptional = userRepository.findById(userId);
    // Check if the user exists
    if (userOptional.isPresent()) {
        User user = userOptional.get();
        // Get papers associated with the user
        List<FileData> papers = fileServices.getFilesByUser(user);
        return ResponseEntity.ok(papers);
    } else {
        // User not found, return 404 Not Found
        return ResponseEntity.notFound().build();
    }
}


    // ----------------------------------------------------------------
}
