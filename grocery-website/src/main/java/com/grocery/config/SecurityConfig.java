package com.grocery.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import static org.springframework.security.config.Customizer.withDefaults;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .antMatchers("/api/customer/**").authenticated()
                .antMatchers("/h2-console/**").hasRole("ADMIN")
                .antMatchers("/", "/api/grocery/**").permitAll())
            .httpBasic(withDefaults())
            .csrf().disable()
            .headers().frameOptions().disable();
        
        return http.build();
    }
}