package com.grocery.util;

public class DataMaskingUtil {
    
    public static String maskMobileNumber(String mobileNumber) {
        if (mobileNumber == null || mobileNumber.length() < 4) {
            return mobileNumber;
        }
        return "XXXXXX" + mobileNumber.substring(mobileNumber.length() - 4);
    }
    
    public static String maskEmail(String email) {
        if (email == null || !email.contains("@")) {
            return email;
        }
        String[] parts = email.split("@");
        String name = parts[0];
        String domain = parts[1];
        
        if (name.length() <= 2) {
            return email;
        }
        
        return name.substring(0, 2) + "..." + "@" + domain;
    }
}