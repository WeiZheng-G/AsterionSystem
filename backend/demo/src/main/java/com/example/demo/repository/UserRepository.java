package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import com.example.demo.DTO.LoginResponse;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.component.SqlFileLoader;

@Repository
public class UserRepository {

    private final NamedParameterJdbcTemplate jdbc;
    private final SqlFileLoader sqlFileLoader;

    public UserRepository(NamedParameterJdbcTemplate jdbc, SqlFileLoader sqlFileLoader) {
        this.jdbc = jdbc;
        this.sqlFileLoader = sqlFileLoader;
    }

    public Optional<LoginResponse> findByUsername(String username, String password) {

        String sql = sqlFileLoader.load(
                "sql/user/select_user.sql");

        var params = new MapSqlParameterSource()
                .addValue("username", username)
                .addValue("password", password);

        List<LoginResponse> results = jdbc.query(
                sql,
                params,
                (rs, rowNum) -> new LoginResponse(
                        "OK",
                        rs.getInt("id"),
                        rs.getString("username")));
        return results.stream().findFirst();
    }

    public int insertUser(String username, String password) {

        String sql = sqlFileLoader.load(
                "sql/user/insert_user.sql");

        var params = new MapSqlParameterSource()
                .addValue("username", username)
                .addValue("password", password);

        return jdbc.update(sql, params);
    }
}
