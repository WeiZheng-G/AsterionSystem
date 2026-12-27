package com.example.demo.repository;

import java.util.List;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import com.example.demo.DTO.ResourceDownloadData;
import com.example.demo.DTO.ResourceResponse;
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

        public List<ResourceResponse> findByUserId(Long userId) {

                String sql = sqlFileLoader.load(
                                "sql/select_resource.sql");

                var params = new MapSqlParameterSource()
                                .addValue("userId", userId);

                return jdbc.query(sql, params, (rs, rowNum) -> new ResourceResponse(
                                rs.getLong("id"),
                                rs.getString("file_name"),
                                rs.getLong("size")));
        }

        public ResourceDownloadData findById(Long id, Long userId) {

                String sql = sqlFileLoader.load(
                                "sql/select_resource_download.sql");

                var params = new MapSqlParameterSource()
                                .addValue("id", id)
                                .addValue("userId", userId);

                return jdbc.queryForObject(
                                sql,
                                params,
                                (rs, rowNum) -> new ResourceDownloadData(
                                                rs.getLong("id"),
                                                rs.getString("file_name"),
                                                rs.getLong("size"),
                                                rs.getString("storage_path")));
        }
}
