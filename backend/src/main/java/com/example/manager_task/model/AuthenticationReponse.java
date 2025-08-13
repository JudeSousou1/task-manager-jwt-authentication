package com.example.manager_task.model;

public class AuthenticationReponse {

    private String token;

    public AuthenticationReponse(String token) {
        this.token = token;
    }

    public String getToken() {
        return token;
    }
}
