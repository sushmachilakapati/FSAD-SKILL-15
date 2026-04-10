package com.klef.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.klef.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}