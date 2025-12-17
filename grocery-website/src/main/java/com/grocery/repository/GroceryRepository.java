package com.grocery.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.grocery.model.GroceryItem;
import com.grocery.model.Category;

public interface GroceryRepository extends JpaRepository<GroceryItem, Long> {
    List<GroceryItem> findByCategory(Category category);
}