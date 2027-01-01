package com.mrvc.mrvcbackend.serviceImpl;

import java.sql.SQLException;

import org.springframework.stereotype.Service;

import com.mrvc.mrvcbackend.dao.LoginDao;
import com.mrvc.mrvcbackend.exception.NoKeyException;
import com.mrvc.mrvcbackend.exception.NotEnabledTestEnv;
import com.mrvc.mrvcbackend.model.AuthenticatedUser;
import com.mrvc.mrvcbackend.services.LoginService;

@Service
public class LoginServiceImpl implements LoginService {

    private final LoginDao loginDao;

    public LoginServiceImpl(LoginDao loginDao) {
        this.loginDao = loginDao;
    }

    /**
     * Validates the user credentials.
     */
    @Override
    public AuthenticatedUser validateUser(
            String username,
            String password,
            String singleLoginSessionId,
            String systemIpa,
            String publicIpa)
            throws Exception, SQLException, NoKeyException, NotEnabledTestEnv {

        return loginDao.validateUser(
                username,
                password,
                singleLoginSessionId,
                systemIpa,
                publicIpa
        );
    }

    /**
     * Retrieves the user's single-login session ID.
     */
    @Override
    public String getSingleLoginSessionId(String userId)
            throws SQLException {

        return loginDao.getSingleLoginSessionId(userId);
    }
}