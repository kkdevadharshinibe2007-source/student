
package com.example.studentmanagement;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordChecker {

    public static void main(String[] args) {

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Password entered during registration
        String enteredPassword = "Deva@123";

        String storedHash = "$2a$10$0Wskih8VzvxwMUmG94z/eOyaQkyzrD2w152ISRSReGlPCshwFiVC6";

        // Check password
        boolean result = encoder.matches(
                enteredPassword,
                storedHash);

        if (result) {
            System.out.println("Password matches: true");
            System.out.println("Your password is correct.");
        } else {
            System.out.println("Password matches: false");
            System.out.println("Your password does not match.");
        }
    }
}
