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
        List<GroceryItem> creditCards = groceryService.getAllGroceries();
        model.addAttribute("creditCards", creditCards);
        return "index";
    }

    @GetMapping("/creditcard/{id}")
    public String getGrocery(@PathVariable Long id, Model model) {
        model.addAttribute("creditCard", groceryService.getGroceryById(id));
        return "credit-card-details";
    }

    @PostMapping("/add")
    public String addGrocery(@ModelAttribute GroceryItem grocery) {
        groceryService.addGrocery(grocery);
        return "redirect:/";
    }
}