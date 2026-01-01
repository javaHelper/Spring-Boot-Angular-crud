package com.example;

import com.example.entity.User;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.util.List;

@SpringBootApplication
public class CrudApiApplication implements CommandLineRunner {

	public static void main(String[] args) {
		SpringApplication.run(CrudApiApplication.class, args);
	}

	@Autowired
	private UserRepository userRepository;

	@Override
	public void run(String... args) throws Exception {
		userRepository.save(new User("John", "Doe", "john.doe@gmail.com", "password", true, "1767200802900_john_doe.jpeg"));
		userRepository.save(new User("Jane", "Smith", "jane.smith@hotmail.com", "password", true, "1767200802900_john_doe.jpeg"));
	}
}
