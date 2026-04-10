package com.klef;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.klef.entity.User;
import com.klef.repository.UserRepository;

@SpringBootApplication
public class Skill15Application {

    public static void main(String[] args) {
        SpringApplication.run(Skill15Application.class, args);
    }

    // Insert default users
    @Bean
    public org.springframework.boot.CommandLineRunner run(UserRepository repo) {
        return args -> {
            repo.save(new User());
            repo.save(new User());
        };
    }
}