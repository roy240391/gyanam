CREATE TABLE IF NOT EXISTS credit_card (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    card_name VARCHAR(255) NOT NULL,
    card_type VARCHAR(100),
    issuer VARCHAR(255),
    annual_fee DOUBLE,
    features TEXT,
    credit_limit DOUBLE,
    offer_description TEXT,
    category INTEGER
);

CREATE TABLE IF NOT EXISTS customer (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50),
    mobile_number VARCHAR(10) NOT NULL UNIQUE,
    email VARCHAR(100) UNIQUE,
    address VARCHAR(200)
);
