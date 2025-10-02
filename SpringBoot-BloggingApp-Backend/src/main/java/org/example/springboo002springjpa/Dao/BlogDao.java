package org.example.springboo002springjpa.Dao;

import org.example.springboo002springjpa.Model.Blog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BlogDao extends JpaRepository<Blog,Integer> {
}
