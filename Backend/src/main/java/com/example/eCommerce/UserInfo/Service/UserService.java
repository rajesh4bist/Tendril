package com.example.eCommerce.UserInfo.Service;

import com.example.eCommerce.UserInfo.DTO.*;
import com.example.eCommerce.UserInfo.Repository.UserRepository;
import com.example.eCommerce.UserInfo.User;
import com.example.eCommerce.exception.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class UserService {

    private final Map<String, EditGrant> editGrants = new ConcurrentHashMap<>();
    private UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public SignUpResponseDto createUser(SignupRequest request) {

        User existingUser = userRepository.getUserByEmail(request.getEmail());

        if (existingUser != null) {
            if (existingUser.getDeleted() == true &&
                    existingUser.getDeletedAt() != null &&
                    existingUser.getDeletedAt().plusDays(30).isAfter(LocalDateTime.now())) {
                throw new AccountPendingDeletionException("Scheduled for deletion.");
            }
            throw new BadRequestException("Email already exists");
        }

        if (!Objects.equals(request.getPassword(), request.getConfirmPassword())) {
            throw new BadRequestException("Passwords do not match");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        SignUpResponseDto signUpResponse = mapToSignUpResponseDto(userRepository.save(user));
        return signUpResponse;
    }

    private SignUpResponseDto mapToSignUpResponseDto(User user) {
        SignUpResponseDto response = new SignUpResponseDto();
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        return response;
    }

    private LoginResponseDto mapToLoginResponseDto(User currentUser) {
        LoginResponseDto loginResponseDto = new LoginResponseDto();
        loginResponseDto.setName(currentUser.getName());
        loginResponseDto.setEmail(currentUser.getEmail());
        return loginResponseDto;
    }

    public LoginResponseDto getUser(LoginRequest request) {
//        if (userRepository.existsByEmail(request.getEmail())) {
//            User currentUser = userRepository.getUserByEmail(request.getEmail());
//            if (Objects.equals(currentUser.getPassword(), request.getPassword())) {
//                return mapToLoginResponseDto(currentUser);
//            }
//            return null;
//        } else {
//            throw new ResourceNotFoundException("User with this email doesn't exist.");
//        }

        User currentUser = userRepository.getUserByEmail(request.getEmail());

        if (currentUser == null) {
            throw new ResourceNotFoundException("User with this email doesn't exist.");
        }

        if (!Objects.equals(currentUser.getPassword(),
                request.getPassword())) {
            return null;
        }
        return mapToLoginResponseDto(currentUser);
    }

    //Verify the password from user
    public boolean passwordMatches(String email, String password) {
        User user = userRepository.getUserByEmail(email);
        return user != null && Objects.equals(user.getPassword(), password);
    }

    //To be used when Edit Account is used
    public EditAccountDetailsResponseDto editAccountDetails(EditAccountDetailsRequestDto editAccountDetailsRequestDto) {
        User currentUser = userRepository.getUserByEmail(editAccountDetailsRequestDto.getCurrentEmail());

        if (
                currentUser == null ||
                        !isEditTokenValid(editAccountDetailsRequestDto.getEditToken(),
                                editAccountDetailsRequestDto.getCurrentEmail())) {

            throw new UnauthorizedException(
                    "Verification expired. Please verify your password again."
            );
        }

        boolean emailChanged = !editAccountDetailsRequestDto.getEmail().equals(currentUser.getEmail());

        if (emailChanged && userRepository.existsByEmail(editAccountDetailsRequestDto.getEmail())) {
            throw new ResourceAlreadyExistsException(
                    "This email is already in use."
            );
        }

        editGrants.remove(editAccountDetailsRequestDto.getEditToken());
        currentUser.setName(editAccountDetailsRequestDto.getName());
        currentUser.setEmail(editAccountDetailsRequestDto.getEmail());
        userRepository.save(currentUser);
        return mapToEditAccountDetailsDto(currentUser);
    }

    private EditAccountDetailsResponseDto mapToEditAccountDetailsDto(User currentUser) {
        EditAccountDetailsResponseDto responseDto = new EditAccountDetailsResponseDto();
        responseDto.setName(currentUser.getName());
        responseDto.setEmail(currentUser.getEmail());
        return responseDto;
    }

    //To be used when password is to be changed.
    public String updatePasswordResponse(UpdatePasswordRequestDto updatePasswordRequestDto) {
        User currentUser = userRepository.getUserByEmail(updatePasswordRequestDto.getEmail());
        if (Objects.equals(currentUser.getPassword(), updatePasswordRequestDto.getPassword())) {
            if (Objects.equals(
                    updatePasswordRequestDto.getNextPassword(),
                    updatePasswordRequestDto.getConfirmPassword())) {
                currentUser.setPassword(updatePasswordRequestDto.getNextPassword());
                userRepository.save(currentUser);
            } else {
                throw new BadRequestException("Passwords don't match");
            }
        } else {
            throw new BadRequestException("Incorrect password");
        }
        return "Password updated successfully.";
    }

    //Delete Account
    public String deleteAccount(LoginRequest deleteAccountRequest) {
        User currentUser = userRepository.getUserByEmail(deleteAccountRequest.getEmail());

        if (!Objects.equals(deleteAccountRequest.getPassword(), currentUser.getPassword())) {
            throw new BadRequestException("Incorrect Password");
        }

        currentUser.setDeleted(true);
        currentUser.setDeletedAt(LocalDateTime.now());

        userRepository.save(currentUser);

        return ("Account deleted successfully");
    }


    //Generating a short-time token for validation
    public String createEditToken(String email, String password) {
        if (!passwordMatches(email, password)) return null;
        String token = UUID.randomUUID().toString();
        editGrants.put(token, new EditGrant(email, Instant.now().plus(5, ChronoUnit.MINUTES)));
        return token;
    }

    private boolean isEditTokenValid(String token, String email) {
        EditGrant grant = token == null ? null : editGrants.get(token); // look, don't remove
        return grant != null && grant.email().equals(email) && grant.expiresAt().isAfter(Instant.now());
    }

    private record EditGrant(String email, Instant expiresAt) {
    }
    //short-time token upto here

}
