package com.grocery.model;

public enum Category {
    FRUITS(0),
    VEGETABLES(1),
    DAIRY(2),
    MEAT(3),
    BEVERAGES(4),
    SNACKS(5);

    private final int value;

    Category(int value) {
        this.value = value;
    }

    public int getValue() {
        return value;
    }
}