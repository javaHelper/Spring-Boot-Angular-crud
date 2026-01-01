package com.example.dto;

import lombok.Data;

@Data
public class UserDTO {
  private Long id;
  private String firstName;
  private String lastName;
  private String email;
  private String password;
  private boolean active;
  private String profileImage;
}