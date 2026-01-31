package com.example.lat3.network

import com.example.lat3.model.AdminResponse
import com.example.lat3.model.LoginRequest
import com.example.lat3.model.LoginResponse
import com.example.lat3.model.UserResponse
import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.Headers
import retrofit2.http.POST

interface ApiService {
    @POST("auth/signin")
    fun login(@Body request: LoginRequest): Call<LoginResponse>

    @POST("auth/signup")
    fun register(@Body request: LoginRequest): Call<LoginResponse>

    @GET("user")
    fun getUser(@Header("Authorization") token: String): Call<UserResponse>

    @GET("admins")
    fun getAdmins(@Header("Authorization") token: String): Call<AdminResponse>
}