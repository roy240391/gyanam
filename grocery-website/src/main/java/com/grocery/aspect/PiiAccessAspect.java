package com.grocery.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class PiiAccessAspect {
    private static final Logger logger = LoggerFactory.getLogger(PiiAccessAspect.class);

    @Around("execution(* com.grocery.repository.CustomerRepository.*(..))")
    public Object logPiiAccess(ProceedingJoinPoint joinPoint) throws Throwable {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        logger.warn("PII data access attempt by user: {} - Method: {}", user, joinPoint.getSignature().getName());
        
        return joinPoint.proceed();
    }
}