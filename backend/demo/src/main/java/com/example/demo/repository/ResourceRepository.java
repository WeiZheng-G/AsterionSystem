package com.example.demo.repository;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.component.SqlFileLoader;

@Repository
public class ResourceRepository {
    private final NamedParameterJdbcTemplate jdbc;
    private final SqlFileLoader sqlFileLoader;

    public ResourceRepository(
            NamedParameterJdbcTemplate jdbc,
            SqlFileLoader sqlFileLoader) {
        this.jdbc = jdbc;
        this.sqlFileLoader = sqlFileLoader;
    }

    public Long save(Long userId, String fileName, long size, String storagePath) {

        String sql = sqlFileLoader.load(
                "sql/insert_resource.sql");

        var params = new MapSqlParameterSource()
                .addValue("userId", userId)
                .addValue("fileName", fileName)
                .addValue("size", size)
                .addValue("storagePath", storagePath);

        return jdbc.queryForObject(sql, params, Long.class);
    }
}
