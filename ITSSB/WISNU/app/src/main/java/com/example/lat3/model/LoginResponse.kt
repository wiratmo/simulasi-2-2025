package com.example.lat3.model

data class LoginResponse(
    val status: String,
    val role: String,
    val token: String?,
    val message: String?
)
