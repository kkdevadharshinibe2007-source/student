import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordTest {
    public static void main(String[] args) {

        BCryptPasswordEncoder encoder =
                new BCryptPasswordEncoder();

        String storedHash = "PASTE_YOUR_EXISTING_HASH_HERE";

        String enteredPassword =
                "ENTER_YOUR_REGISTERED_PASSWORD_HERE";

        System.out.println(
                "Password matches: " +
                encoder.matches(enteredPassword, storedHash)
        );
    }
}