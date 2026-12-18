package com.shakthisena.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.shakthisena.backend.repository.jpa")
@EnableMongoRepositories(basePackages = "com.shakthisena.backend.repository.mongo")
public class ShakthiSenaBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShakthiSenaBackendApplication.class, args);
    }
}
