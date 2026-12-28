package com.example.demo.repository;

import java.util.List;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.DTO.ProjectResponse;

import com.example.demo.component.SqlFileLoader;

@Repository
public class ProjectRepository {
    private final NamedParameterJdbcTemplate jdbc;
    private final SqlFileLoader sqlFileLoader;

    public ProjectRepository(
            NamedParameterJdbcTemplate jdbc,
            SqlFileLoader sqlFileLoader) {
        this.jdbc = jdbc;
        this.sqlFileLoader = sqlFileLoader;
    }

    public List<ProjectResponse> findByUserId(Long userId) {
        String sql = sqlFileLoader.load("sql/select_project.sql");
        var params = new MapSqlParameterSource().addValue("userId", userId);
        return jdbc.query(sql, params, (rs, rowNum) -> new ProjectResponse(
                rs.getLong("id"),
                rs.getString("project_name")));
    }

    public int insertProject(Long userId, String projectname) {
        String sql = sqlFileLoader.load("sql/insert_project.sql");
        var params = new MapSqlParameterSource()
                .addValue("userId", userId)
                .addValue("projectname", projectname);
        return jdbc.update(sql, params);
    }
}
