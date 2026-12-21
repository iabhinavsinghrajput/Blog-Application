package com.blog.BloggingProject.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

// Sends the page URLs to the React app, so /new and /edit/1 still work.
@Controller
public class PageController {

    @GetMapping({"/new", "/edit/{id}"})
    public String reactApp() {
        return "forward:/index.html";
    }
}
