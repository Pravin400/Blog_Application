package org.example.springboo002springjpa.Service;

import lombok.AllArgsConstructor;
import org.example.springboo002springjpa.Dao.BlogDao;
import org.example.springboo002springjpa.Model.Blog;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@AllArgsConstructor
@Service
public class UserBlogService {

    @Autowired
    private BlogDao blogDao;

    public List<Blog> getAllBlogs() {
        return blogDao.findAll();
    }

    public Blog getBlogById(int id) {
        return blogDao.findById(id).get();
    }

    public void deleteBlogById(int id) {
        blogDao.deleteById(id);
    }

    public Blog createBlog(Blog blog) {
        return blogDao.save(blog);
    }

    public Blog updateBlogById(Blog blog) {
        return blogDao.save(blog);
    }
}
