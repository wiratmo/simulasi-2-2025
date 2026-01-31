package com.example.myapplication.api

data class ApiResponse(
    val status: String,
    val token: String? = null,
    val role: String? = null
)
