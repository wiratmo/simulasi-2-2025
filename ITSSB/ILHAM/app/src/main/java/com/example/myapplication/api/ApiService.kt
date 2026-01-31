package com.example.myapplication.api

import com.example.myapplication.model.LoginRequest
import com.example.myapplication.model.RegisterRequest
import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.POST

interface ApiService {
    @POST("api/v1/auth/signin")
    fun login(@Body body: LoginRequest): Call<ApiResponse>

    @POST("api/v1/auth/signup")
    fun register(@Body body: RegisterRequest): Call<ApiResponse>
}