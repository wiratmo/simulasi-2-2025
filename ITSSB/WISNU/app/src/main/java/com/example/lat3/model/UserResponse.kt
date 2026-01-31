package com.example.lat3.model

data class UserResponse(
    val id: Int,
    val username: String,
    val password: String,
    val last_login_at : String,
    val created_at : String,
    val updated_at: String
)
