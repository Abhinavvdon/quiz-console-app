package com.quizapp.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI quizOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("QuizCraft REST API")
                        .description("RESTful Backend for QuizCraft - An Interactive Full-Stack Quiz Platform built with Java 21 and Spring Boot 3")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Abhinav")
                                .url("https://github.com/Abhinavvdon/quiz-console-app"))
                        .license(new License().name("MIT")));
    }
}
