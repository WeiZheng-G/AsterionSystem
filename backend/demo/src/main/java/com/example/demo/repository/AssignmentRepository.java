package com.example.demo.repository;

import java.util.List;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.DTO.AssignmentResponse;

import com.example.demo.component.SqlFileLoader;

@Repository
public class AssignmentRepository {
    private final NamedParameterJdbcTemplate jdbc;
    private final SqlFileLoader sqlFileLoader;

    public AssignmentRepository(
            NamedParameterJdbcTemplate jdbc,
            SqlFileLoader sqlFileLoader) {
        this.jdbc = jdbc;
        this.sqlFileLoader = sqlFileLoader;
    }

    public List<AssignmentResponse> findByUserId(Long userId) {
        String sql = sqlFileLoader.load("sql/select_assignment.sql");
        var params = new MapSqlParameterSource().addValue("userId", userId);
        return jdbc.query(sql, params, (rs, rowNum) -> new AssignmentResponse(
                rs.getLong("id"),
                rs.getString("assign_name")));
    }

    public int insertAssignment(Long userId, String assignmentname) {
        String sql = sqlFileLoader.load("sql/insert_assignment.sql");
        var params = new MapSqlParameterSource()
                .addValue("userId", userId)
                .addValue("assignmentname", assignmentname);
        return jdbc.update(sql, params);
    }
}
