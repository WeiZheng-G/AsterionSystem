package com.example.demo.repository;

import java.util.List;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.DTO.RecordResponse;

import com.example.demo.component.SqlFileLoader;

@Repository
public class RecordRepository {
    private final NamedParameterJdbcTemplate jdbc;
    private final SqlFileLoader sqlFileLoader;

    public RecordRepository(
            NamedParameterJdbcTemplate jdbc,
            SqlFileLoader sqlFileLoader) {
        this.jdbc = jdbc;
        this.sqlFileLoader = sqlFileLoader;
    }

    public List<RecordResponse> findByUserId(Long userId) {
        String sql = sqlFileLoader.load("sql/select_record.sql");
        var params = new MapSqlParameterSource().addValue("userId", userId);
        return jdbc.query(sql, params, (rs, rowNum) -> new RecordResponse(
                rs.getLong("id"),
                rs.getString("records_name")));
    }

    public int insertRecord(Long userId, String recordname) {
        String sql = sqlFileLoader.load("sql/insert_record.sql");
        var params = new MapSqlParameterSource()
                .addValue("userId", userId)
                .addValue("recordname", recordname);
        return jdbc.update(sql, params);
    }
}
