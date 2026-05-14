package com.ieee;

import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.ieee.model.Role;
import com.ieee.model.User;
import com.ieee.model.UserRole;
import com.ieee.service.UserService;

@SpringBootApplication
public class IeeeApplication implements CommandLineRunner {

    @Autowired
    private UserService userService;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;


    public static void main(String[] args) {


        SpringApplication.run(IeeeApplication.class, args);

        


    }

    @Override
    public void run(String... args) throws Exception {
        System.out.println(" ------ Started Backend Service -------");

  	
	// 	try{System.out.println("Starting ");

		// User user= new User();
		// user.setUsername("ApMoSys2012");
		// user.setFirstName("ApMoSys");
		// user.setLastName("2012");
		// user.setEmail("apmosys2012@gmail.com");
		// user.setPassword(this.bCryptPasswordEncoder.encode("Apmosys2012"));
		
		// Role role1=new Role();
		// role1.setRoleId(1L);
		// role1.setRoleName("ADMIN");
		

		// Set<UserRole> userRoleSet = new HashSet<>();

        // UserRole userRole = new UserRole();
		// userRole.setRole(role1);
		// userRole.setUser(user);
		// userRoleSet.add(userRole);


	    // User user1 = this.userService.createUser(user, userRoleSet);
        // System.out.println(user1.getUsername());

		// User user= new User();
		// user.setUsername("ApMoSys2024");
		// user.setFirstName("ApMoSys");
		// user.setLastName("2024");
		// user.setEmail("apmosys2024@gmail.com");
		// user.setPassword(this.bCryptPasswordEncoder.encode("Apmosys2024"));
		
		// Role role1=new Role();
		// role1.setRoleId(2L);
		// role1.setRoleName("PUBLISHER");
		

		// Set<UserRole> userRoleSet = new HashSet<>();

        // UserRole userRole = new UserRole();
		// userRole.setRole(role1);
		// userRole.setUser(user);
		// userRoleSet.add(userRole);


	    // User user1 = this.userService.createUser(user, userRoleSet);
        // System.out.println(user1.getUsername());
		
		
	
	
	
	// }
		
	// 	catch (UserFoundException e) {
	// 		       e.printStackTrace();
	// 		 }
	



		
	
	}

}

