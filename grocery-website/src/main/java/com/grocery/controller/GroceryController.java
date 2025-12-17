package com.grocery.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import com.grocery.model.GroceryItem;
import com.grocery.service.GroceryService;

@Controller
public class GroceryController {
    @Autowired
    private GroceryService groceryService;

    @GetMapping("/")
    public String listGroceries(Model model) {
        List<GroceryItem> groceries = groceryService.getAllGroceries();
        model.addAttribute("groceries", groceries);
        return "index";
    }

    @GetMapping("/grocery/{id}")
    public String getGrocery(@PathVariable Long id, Model model) {
        model.addAttribute("grocery", groceryService.getGroceryById(id));
        return "grocery";
    }

    @PostMapping("/add")
    public String addGrocery(@ModelAttribute GroceryItem grocery) {
        groceryService.addGrocery(grocery);
        return "redirect:/";
    }
}