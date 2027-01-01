package com.mrvc.mrvcbackend.services;
import java.sql.SQLException;

import com.mrvc.mrvcbackend.exception.NoKeyException;
import com.mrvc.mrvcbackend.exception.NotEnabledTestEnv;
import com.mrvc.mrvcbackend.model.AuthenticatedUser;

public interface LoginService {

    AuthenticatedUser validateUser(
            String username,
            String password,
            String singleLoginSessionId,
            String systemIpa,
            String publicIpa
    ) throws Exception, SQLException, NoKeyException, NotEnabledTestEnv;

    String getSingleLoginSessionId(String userId) throws SQLException;
}