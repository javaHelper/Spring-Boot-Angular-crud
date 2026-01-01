package com.example.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Base64;

@RestController
@CrossOrigin("*") // Allow all origins
@RequestMapping("/api/images")
public class FileController {

    @GetMapping("/{filename}")
    public ResponseEntity<String> getImage(@PathVariable String filename) {
        try {
            // Use your EXACT path from terminal
            String filePath = "/Users/prats/Documents/Prateek/Angular-Learnings/Spring-Boot-Angular-Full-Stack/crud-api/uploads/" + filename;

            System.out.println("Looking for file: " + filePath);

            Path path = Paths.get(filePath);

            if (!Files.exists(path)) {
                System.out.println("File does NOT exist!");
                return ResponseEntity.notFound().build();
            }

            // Read file bytes
            byte[] fileBytes = Files.readAllBytes(path);

            // Convert to base64
            String base64Image = Base64.getEncoder().encodeToString(fileBytes);

            // Determine content type
            String contentType = "image/jpeg"; // default
            if (filename.toLowerCase().endsWith(".png")) {
                contentType = "image/png";
            }

            // Return as data URL
            String dataUrl = "data:" + contentType + ";base64," + base64Image;

            System.out.println("Successfully loaded image: " + filename);

            return ResponseEntity.ok(dataUrl);

        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).build();
        }
    }
}