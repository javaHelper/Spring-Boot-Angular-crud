package com.example.service;

import com.example.dto.UserDTO;
import com.example.entity.User;
import com.example.exception.UserNotFoundException;
import com.example.mapper.UserDTOMapper;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public List<UserDTO> getAllUsers() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(UserDTOMapper::convertToDTO)
                .toList();
    }

    public UserDTO findUserById(Long id) {
        return userRepository.findById(id)
                .map(UserDTOMapper::convertToDTO)
                .orElse(null);
    }

    public void deleteUserById(Long id) {
        Optional<User> userOptional = userRepository.findById(id);
        if (userOptional.isEmpty()) {
            throw new UserNotFoundException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
    }

    @Transactional
    public UserDTO createUser(UserDTO userDTO, MultipartFile multipartFile) throws IOException {
        if (multipartFile != null && !multipartFile.isEmpty()) {
            String fileName = System.currentTimeMillis() + "_" + multipartFile.getOriginalFilename();
            Path filePath = Paths.get(uploadDir, fileName);

            // Ensure the upload directory exists
            Files.createDirectories(Paths.get(uploadDir));

            // Save the file to the server
            multipartFile.transferTo(filePath.toFile());

            // store the file name in the DB
            userDTO.setProfileImage(fileName);
        }

        // save user to the database
        User savedUser = userRepository.save(UserDTOMapper.convertToEntity(userDTO));
        return UserDTOMapper.convertToDTO(savedUser);
    }



    public UserDTO updateUser(Long id, UserDTO userDTO, MultipartFile image) throws IOException {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));

        existingUser.setFirstName(userDTO.getFirstName());
        existingUser.setLastName(userDTO.getLastName());
        existingUser.setEmail(userDTO.getEmail());
        existingUser.setPassword(userDTO.getPassword());

        if (image != null && !image.isEmpty()) {
            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
            Path filePath = Paths.get(uploadDir, fileName);

            // Ensure the upload directory exists
            Files.createDirectories(Paths.get(uploadDir));

            // Save the file to the server
            image.transferTo(filePath.toFile());

            // Update profile image in the user entity
            existingUser.setProfileImage(fileName);
        }
        existingUser.setActive(userDTO.isActive());

        User savedUser = userRepository.save(existingUser);

        return UserDTOMapper.convertToDTO(savedUser);
    }
}
