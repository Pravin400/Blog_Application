package org.example.springboo002springjpa.Service;

import lombok.AllArgsConstructor;
import org.example.springboo002springjpa.Dao.BlogDao;
import org.example.springboo002springjpa.Dao.UserDao;
import org.example.springboo002springjpa.Model.Blog;
import org.example.springboo002springjpa.Model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@AllArgsConstructor
@Service
public class UserLoginService {

    @Autowired
    private UserDao userDao;



    public User createUser(User user) {
        return userDao.save(user);
    }

    public String loginUser(User user) {
        Optional<User> dbUser = userDao.findByEmail(user.getEmail());
        if (dbUser.isPresent() && dbUser.get().getPassword().equals(user.getPassword())) {
            return "Login Successful";
        } else {
            return "Invalid email or password";
        }

    }

}
