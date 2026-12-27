package com.foodie.auth.controller;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "http://localhost:5190")
public class FoodController {

    private final JdbcTemplate jdbcTemplate;

    public FoodController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping
    public List<Map<String, Object>> getAllFoods() {

        String sql = "SELECT * FROM food_items";

        return jdbcTemplate.queryForList(sql);
    }
}