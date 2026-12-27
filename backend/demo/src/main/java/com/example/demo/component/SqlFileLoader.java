package com.example.demo.component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

@Component
public class SqlFileLoader {
    public String load(String path) {
        try (var input = new ClassPathResource(path).getInputStream()) {
            return new String(
                    input.readAllBytes(),
                    StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new IllegalStateException(
                    "Cannot load SQL file: " + path, e);
        }
    }
}
