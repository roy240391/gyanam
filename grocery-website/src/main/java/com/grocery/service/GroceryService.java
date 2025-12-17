package com.grocery.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.grocery.model.GroceryItem;
import com.grocery.model.Category;
import com.grocery.repository.GroceryRepository;

@Service
public class GroceryService {
    @Autowired
    private GroceryRepository groceryRepository;

    public List<GroceryItem> getAllGroceries() {
        return groceryRepository.findAll();
    }

    public GroceryItem getGroceryById(Long id) {
        return groceryRepository.findById(id).orElse(null);
    }

    public List<GroceryItem> getGroceriesByCategory(Category category) {
        return groceryRepository.findByCategory(category);
    }

    public GroceryItem addGrocery(GroceryItem item) {
        return groceryRepository.save(item);
    }
}