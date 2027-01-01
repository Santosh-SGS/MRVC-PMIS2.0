
package com.mrvc.mrvcbackend.daoImpl;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.sql.SQLException;

import javax.sql.DataSource;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;

import com.mrvc.mrvcbackend.config.EncryptDecrypt;
import com.mrvc.mrvcbackend.config.RandomGenerator;
import com.mrvc.mrvcbackend.dao.LoginDao;
import com.mrvc.mrvcbackend.exception.NoKeyException;
import com.mrvc.mrvcbackend.exception.NotEnabledTestEnv;
import com.mrvc.mrvcbackend.model.AuthenticatedUser;

@Repository
public class LoginDaoImpl implements LoginDao {

    private final DataSource dataSource;

    @Value("${no.pmis.form.Key:No PMIS key assigned}")
    private String noKeyAssigned;

    // Set this property to qa or production in application.properties.
    @Value("${pmis.environment:qa}")
    private String pmisEnvironment;

    public LoginDaoImpl(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @Override
    public AuthenticatedUser validateUser(
            String username,
            String password,
            String singleLoginSessionId,
            String systemIpa,
            String publicIpa)
            throws Exception, SQLException, NoKeyException, NotEnabledTestEnv {

        if (username == null || username.trim().isEmpty()
                || password == null || password.isEmpty()) {
            return null;
        }

        String encryptedPassword = EncryptDecrypt.encrypt(password);

        String sql =
        "SELECT u.user_id, u.user_name, u.password, u.designation, " +
        "u.email_id, " +
        "CAST(u.mobile_number AS CHAR) AS mobile_number, " +
        "CAST(u.landline AS CHAR) AS landline, " +
        "CAST(u.extension AS CHAR) AS extension, " +
        "u.department_fk, u.reporting_to_id_srfk, u.pmis_key_fk, " +
        "u.user_role_name_fk, u.remarks, u.user_image, " +
        "ur.user_role_code, u.user_type_fk, " +
        "u.single_login_session_id, u.is_password_encrypted, " +
        "u.is_test_env_enabled " +
        "FROM [user] u " +
        "LEFT JOIN user_role ur " +
        "ON u.user_role_name_fk = ur.user_role_name " +
        "WHERE (u.user_id = ? OR u.email_id = ?) ";

        if ("Synergiz".equals(username)) {
            sql += "AND (u.password = ? OR u.password = ?)";
        } else {
            sql += "AND u.password = ?";
        }

        try (Connection connection = dataSource.getConnection()) {

            connection.setAutoCommit(false);

            try {
                AuthenticatedUser authenticatedUser = null;
                String existingSessionId = null;

                try (PreparedStatement ps = connection.prepareStatement(sql)) {

                    ps.setString(1, username);
                    ps.setString(2, username);

                    if ("Synergiz".equals(username)) {
                        ps.setString(3, encryptedPassword);
                        ps.setString(4, password);
                    } else {
                        ps.setString(3, encryptedPassword);
                    }

                    try (ResultSet rs = ps.executeQuery()) {

                        if (rs.next()) {

                            authenticatedUser = new AuthenticatedUser();

                            authenticatedUser.setUserId(
                                    rs.getString("user_id"));

                            authenticatedUser.setUserName(
                                    rs.getString("user_name"));

                            authenticatedUser.setDesignation(
                                    rs.getString("designation"));

                            authenticatedUser.setEmailId(
                                    rs.getString("email_id"));

                            authenticatedUser.setMobileNumber(
                                    rs.getString("mobile_number"));

                            authenticatedUser.setLandline(
                                    rs.getString("landline"));

                            authenticatedUser.setExtension(
                                    rs.getString("extension"));

                            authenticatedUser.setDepartmentFk(
                                    rs.getString("department_fk"));

                            authenticatedUser.setReportingToId(
                                    rs.getString("reporting_to_id_srfk"));

                            authenticatedUser.setPmisKeyFk(
                                    rs.getString("pmis_key_fk"));

                            authenticatedUser.setUserRoleNameFk(
                                    rs.getString("user_role_name_fk"));

                            authenticatedUser.setRemarks(
                                    rs.getString("remarks"));

                            authenticatedUser.setUserImage(
                                    rs.getString("user_image"));

                            authenticatedUser.setUserRoleCode(
                                    rs.getString("user_role_code"));

                            authenticatedUser.setUserTypeFk(
                                    rs.getString("user_type_fk"));

                            authenticatedUser.setIsPasswordEncrypted(
                                    rs.getString("is_password_encrypted"));

                            authenticatedUser.setIsTestEnvEnabled(
                                    rs.getString("is_test_env_enabled"));

                            existingSessionId =
                                    rs.getString("single_login_session_id");
                        }
                    }
                }

                // Invalid username or password.
                if (authenticatedUser == null) {
                    connection.commit();
                    return null;
                }

                // Validate PMIS key before creating login history.
                String pmisKey = authenticatedUser.getPmisKeyFk();

                if (pmisKey == null || pmisKey.trim().isEmpty()) {
                    throw new NoKeyException(noKeyAssigned);
                }

                // QA environment eligibility check.
                if ("qa".equalsIgnoreCase(pmisEnvironment)
                        || "pmis_qa".equalsIgnoreCase(pmisEnvironment)) {

                    String testEnabled =
                            authenticatedUser.getIsTestEnvEnabled();

                    if (testEnabled == null
                            || testEnabled.trim().isEmpty()
                            || "false".equalsIgnoreCase(testEnabled.trim())) {

                        throw new NotEnabledTestEnv(
                                "Test Environment not enabled for your account");
                    }
                }

                // Preserve the existing single-login session logic.
                String newSessionId = existingSessionId;

                if (newSessionId == null
                        || newSessionId.trim().isEmpty()
                        || !newSessionId.equals(singleLoginSessionId)) {

                    newSessionId =
                            RandomGenerator.generateAlphaNumericRandom(45);

                    updateSingleLoginSessionId(
                            newSessionId,
                            authenticatedUser.getUserId(),
                            connection);
                }

                authenticatedUser.setSingleLoginSessionId(newSessionId);

                // Close previous open login-history records.
                String closePreviousLogins =
                        "UPDATE user_login_details " +
                        "SET logout_date_time = CURRENT_TIMESTAMP, " +
                        "logout_type_fk = 'Forced' " +
                        "WHERE user_id_fk = ? " +
                        "AND logout_date_time IS NULL";

                try (PreparedStatement ps =
                        connection.prepareStatement(closePreviousLogins)) {

                    ps.setString(1, authenticatedUser.getUserId());
                    ps.executeUpdate();
                }

                // Insert new login-history record.
                String insertLoginHistory =
                        "INSERT INTO user_login_details " +
                        "(user_id_fk, login_date_time, last_active_date_time, " +
                        "system_ipa, public_ipa) " +
                        "VALUES (?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?, ?)";

                try (PreparedStatement ps =
                        connection.prepareStatement(
                                insertLoginHistory,
                                Statement.RETURN_GENERATED_KEYS)) {

                    ps.setString(1, authenticatedUser.getUserId());
                    ps.setString(2, systemIpa);
                    ps.setString(3, publicIpa);

                    ps.executeUpdate();

                    try (ResultSet generatedKeys = ps.getGeneratedKeys()) {

                        if (generatedKeys.next()) {
                            authenticatedUser.setUserLoginDetailsId(
                                    generatedKeys.getString(1));
                        }
                    }
                }

                connection.commit();

                return authenticatedUser;

            } catch (Exception ex) {

                connection.rollback();
                throw ex;
            }
        }
    }

    private void updateSingleLoginSessionId(
            String sessionId,
            String userId,
            Connection connection) throws SQLException {

        String sql =
                "UPDATE [user] " +
                "SET single_login_session_id = ? " +
                "WHERE user_id = ?";

        try (PreparedStatement ps = connection.prepareStatement(sql)) {

            ps.setString(1, sessionId);
            ps.setString(2, userId);

            ps.executeUpdate();
        }
    }

    @Override
    public String getSingleLoginSessionId(String userId)
            throws SQLException {

        String sql =
                "SELECT single_login_session_id " +
                "FROM [user] WHERE user_id = ?";

        try (Connection connection = dataSource.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {

            ps.setString(1, userId);

            try (ResultSet rs = ps.executeQuery()) {

                if (rs.next()) {
                    return rs.getString("single_login_session_id");
                }
            }
        }

        return null;
    }
}

