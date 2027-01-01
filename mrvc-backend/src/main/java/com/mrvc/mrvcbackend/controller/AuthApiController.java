package com.mrvc.mrvcbackend.controller;

import java.sql.SQLException;
import java.util.Collections;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mrvc.mrvcbackend.dto.LoginRequest;
import com.mrvc.mrvcbackend.dto.LoginResponse;
import com.mrvc.mrvcbackend.exception.NoKeyException;
import com.mrvc.mrvcbackend.exception.NotEnabledTestEnv;
import com.mrvc.mrvcbackend.model.AuthenticatedUser;
import com.mrvc.mrvcbackend.services.LoginService;

@RestController
@RequestMapping("/api/auth")
public class AuthApiController {

    private static final Logger logger =
            LoggerFactory.getLogger(AuthApiController.class);

    private final LoginService loginService;

    public AuthApiController(LoginService loginService) {
        this.loginService = loginService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletRequest httpRequest) {

        try {
            // Read the previous PMIS single-login session ID.
            HttpSession existingSession = httpRequest.getSession(false);

            String singleLoginSessionId = null;

            if (existingSession != null) {
                Object sessionValue =
                        existingSession.getAttribute("SINGLE_LOGIN_SESSION_ID");

                if (sessionValue != null) {
                    singleLoginSessionId = sessionValue.toString();
                }
            }

            // Obtain client IP address.
            String systemIpa = httpRequest.getRemoteAddr();
            String publicIpa = systemIpa;

            // Authenticate using existing PMIS login logic.
            AuthenticatedUser user = loginService.validateUser(
                    request.getUsername(),
                    request.getPassword(),
                    singleLoginSessionId,
                    systemIpa,
                    publicIpa
            );

            // Invalid username or password.
            if (user == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(createFailureResponse(
                                "Invalid username or password"));
            }

            // Prevent session fixation after successful authentication.
            if (existingSession != null) {
                existingSession.invalidate();
            }

            HttpSession session = httpRequest.getSession(true);

            // Store authenticated user in HTTP session.
            session.setAttribute("user", user);

            session.setAttribute("USER_ID", user.getUserId());
            session.setAttribute("USER_NAME", user.getUserName());
            session.setAttribute(
                    "USER_ROLE_NAME", user.getUserRoleNameFk());
            session.setAttribute(
                    "USER_ROLE_CODE", user.getUserRoleCode());
            session.setAttribute(
                    "USER_TYPE", user.getUserTypeFk());
            session.setAttribute(
                    "USER_DESIGNATION", user.getDesignation());
            session.setAttribute(
                    "SINGLE_LOGIN_SESSION_ID",
                    user.getSingleLoginSessionId());
            session.setAttribute(
                    "USER_LOGIN_DETAILS_ID",
                    user.getUserLoginDetailsId());

            // Prepare safe response for React.
            LoginResponse response = new LoginResponse();

            response.setSuccess(true);
            response.setMessage("Login successful");
            response.setUserId(user.getUserId());
            response.setUsername(user.getUserName());
            response.setRole(user.getUserRoleNameFk());
            response.setRoleCode(user.getUserRoleCode());
            response.setDesignation(user.getDesignation());
            response.setUserType(user.getUserTypeFk());

            // Module permissions will be integrated separately.
            response.setModules(Collections.emptyList());

            return ResponseEntity.ok(response);

        } catch (NoKeyException ex) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createFailureResponse(ex.getMessage()));

        } catch (NotEnabledTestEnv ex) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(createFailureResponse(ex.getMessage()));

        } catch (SQLException ex) {

            logger.error("Database error during login", ex);

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createFailureResponse(
                            "Unable to process login due to a database error"));

        } catch (Exception ex) {

            logger.error("Unexpected error during login", ex);

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createFailureResponse(
                            "Unable to process login"));
        }
    }

    private LoginResponse createFailureResponse(String message) {

        LoginResponse response = new LoginResponse();

        response.setSuccess(false);
        response.setMessage(message);

        return response;
    }
}
