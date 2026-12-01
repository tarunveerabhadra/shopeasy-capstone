package com.shopeasy.config;

import com.shopeasy.model.Product;
import com.shopeasy.model.User;
import com.shopeasy.repository.ProductRepository;
import com.shopeasy.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public DataInitializer(UserRepository userRepository, ProductRepository productRepository) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@shopeasy.com")) {
            userRepository.save(new User(
                    "Store Admin",
                    "admin@shopeasy.com",
                    passwordEncoder.encode("admin123"),
                    "ADMIN"
            ));
        }

        if (!userRepository.existsByEmail("user@shopeasy.com")) {
            userRepository.save(new User(
                    "Sweet Tooth",
                    "user@shopeasy.com",
                    passwordEncoder.encode("user123"),
                    "USER"
            ));
        }

        if (productRepository.count() == 0) {
            productRepository.saveAll(List.of(
                    new Product("Belgian 70% Dark Chocolate Bar", "Dark Chocolate", 249.0, 50),
                    new Product("Hazelnut Praline Truffles (12pc)", "Truffles", 499.0, 30),
                    new Product("Rainbow Sour Gummy Bears", "Gummies", 149.0, 80),
                    new Product("Sea Salt Caramel Fudge", "Fudge", 299.0, 40),
                    new Product("Classic Swiss Milk Chocolate", "Milk Chocolate", 199.0, 65),
                    new Product("Strawberry Swirl Lollipops (Pack of 6)", "Hard Candy", 120.0, 100),
                    new Product("Almond & Cranberry Chocolate Bark", "Artisan Chocolate", 349.0, 25),
                    new Product("Mint Crisp Chocolate Squares", "Dark Chocolate", 179.0, 45)
            ));
        }
    }
}