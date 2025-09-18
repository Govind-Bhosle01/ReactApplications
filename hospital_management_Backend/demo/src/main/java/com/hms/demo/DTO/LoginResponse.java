package com.hms.demo.DTO;

import com.hms.demo.Enum.Role;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

public class LoginResponse {
    private String token;

    private long expiresIn;
    @Enumerated(EnumType.STRING)
    private Role role;
    private Integer id;

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getToken() {
        return token;
    }


    public void setToken(String token) {
        this.token = token;
    }

    public void setExpiresIn(long expiresIn) {
        this.expiresIn = expiresIn;
    }

    public long getExpiresIn() {
        return expiresIn;
    }

    public void setId(Integer id) {
        this.id=id;
    }
    public Integer getId(){
return id;
    }
}