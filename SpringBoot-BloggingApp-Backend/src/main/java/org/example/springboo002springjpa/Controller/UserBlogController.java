package org.example.springboo002springjpa.Controller;

import org.example.springboo002springjpa.Model.Blog;
import org.example.springboo002springjpa.Service.UserBlogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/blog/blogs")
public class UserBlogController {

    @Autowired
    private UserBlogService userBlogService;

    @GetMapping()
    public List<Blog> getAllBlogs() {
        return userBlogService.getAllBlogs();
    }

    @GetMapping("/{id}")
    public Blog getBlogById(@PathVariable int id) {
        return userBlogService.getBlogById(id);
    }

    @PutMapping
    public String updateBlog(@RequestBody Blog blog) {
        userBlogService.updateBlogById(blog);
        return  "redirect:/blog/blogs" ;
    }

    @PostMapping
    public String createBlog(@RequestBody Blog blog) {
                userBlogService.createBlog(blog);
        return  "redirect:/blog/blogs" ;
    }

    @DeleteMapping("/{id}")
    public String deleteBlog(@PathVariable int id) {
         userBlogService.deleteBlogById(id);
         return  "redirect:/blog/blogs" ;
    }



}


