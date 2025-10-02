package org.example.springboo002springjpa.Controller;

import org.example.springboo002springjpa.Model.User;
import org.example.springboo002springjpa.Service.UserLoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/blog/login")
public class UserLoginController {

    @Autowired
    private UserLoginService userLoginService;


    @PostMapping("/createuser")
    public String createUser(@RequestBody User user) {
        userLoginService.createUser(user);
        return  "usercreated successfully" ;
    }

    @PostMapping("/loginuser")
    public String loginUser(@RequestBody User user) {
         return userLoginService.loginUser(user);
    }

}


