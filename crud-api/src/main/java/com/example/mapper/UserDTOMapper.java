package com.example.mapper;

import com.example.dto.UserDTO;
import com.example.entity.User;

public class UserDTOMapper {
    private UserDTOMapper(){ }

    public static User convertToEntity(UserDTO userDTO) {
        User user = new User();
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setEmail(userDTO.getEmail());
        user.setActive(userDTO.isActive());
        user.setPassword(userDTO.getPassword());
        user.setProfileImage(userDTO.getProfileImage());
        return user;
    }

    public static UserDTO convertToDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setEmail(user.getEmail());
        dto.setActive(user.getActive());
        dto.setPassword(user.getPassword());
        dto.setProfileImage(user.getProfileImage());
        return dto;
    }
}
