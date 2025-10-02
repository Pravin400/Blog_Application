package org.example.springboo002springjpa.Dao;

import org.example.springboo002springjpa.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserDao extends JpaRepository<User,Integer> {
    // ✅ Correct
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

}
