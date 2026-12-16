package com.example.eCommerce.UserInfo.Controller;

import com.example.eCommerce.UserInfo.DTO.*;
import com.example.eCommerce.UserInfo.Repository.UserRepository;
import com.example.eCommerce.UserInfo.Service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RequestMapping("/users")
@RestController
@CrossOrigin(origins = "http://localhost:5173")

public class UserController {
    private final UserService userService;

    public UserController(UserService userService, UserRepository userRepository) {
        this.userService = userService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> createUser(@RequestBody SignupRequest request) {

        SignUpResponseDto signUpResponse = userService.createUser(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(signUpResponse);
    }

    @PostMapping("/login")
    public ResponseEntity<?> getUser(@RequestBody LoginRequest request) {

        LoginResponseDto user = userService.getUser(request);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Incorrect password");
        }
        return ResponseEntity.ok(user);
    }

    @PostMapping("/verifyPassword")
    public ResponseEntity<?> verifyPassword(@RequestBody LoginRequest request) {
        String token = userService.createEditToken(request.getEmail(), request.getPassword());
//        if (userService.passwordMatches(request.getEmail(), request.getPassword())) {
//            return ResponseEntity.ok().build();
//        }
        if (token == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Incorrect password");
        }
        return ResponseEntity.ok(Map.of("editToken", token));
    }


    @PutMapping("/editAccount")
    public ResponseEntity<?> editAccountDetails(@RequestBody EditAccountDetailsRequestDto editAccountDetailsDto) {

        EditAccountDetailsResponseDto editAccountDetailsResponseDto = userService.editAccountDetails(editAccountDetailsDto);
        return ResponseEntity.ok(editAccountDetailsResponseDto);
    }

    @PutMapping("/updatePassword")
    public ResponseEntity<?> updatePassword(@RequestBody UpdatePasswordRequestDto passwordRequestDto) {

        String passwordUpdateStatus = userService.updatePasswordResponse(passwordRequestDto);
        return ResponseEntity.ok(passwordUpdateStatus);

    }

    @DeleteMapping("/deleteAccount")
    public ResponseEntity<?> deleteUser(@RequestBody LoginRequest deleteAccountRequest) {
        String userDeletionStatus = userService.deleteAccount(deleteAccountRequest);
        return ResponseEntity.ok(userDeletionStatus);
    }
}
