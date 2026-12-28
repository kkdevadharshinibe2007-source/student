package com.example.studentmanagement;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordGenerator {

    public static void main(String[] args) {

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String password = "NewPassword@123";

        String encryptedPassword = encoder.encode(password);

        System.out.println("Encrypted Password:");
        System.out.println(encryptedPassword);
    }
}