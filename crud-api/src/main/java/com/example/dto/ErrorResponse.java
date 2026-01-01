package com.example.dto;

import lombok.Data;

@Data
public class ErrorResponse {

    private String statusCode;
    private String message;

    public ErrorResponse(String statusCode, String message) {
        super();
        this.statusCode = statusCode;
        this.message = message;
    }
}