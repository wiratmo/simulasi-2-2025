package com.example.myapplication.ui.auth

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.myapplication.MainActivity
import com.example.myapplication.api.ApiClient
import com.example.myapplication.api.ApiResponse
import com.example.myapplication.databinding.ActivityLoginBinding
import com.example.myapplication.model.LoginRequest
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class LoginActivity : AppCompatActivity() {
    private val binding by lazy { ActivityLoginBinding.inflate(layoutInflater) }
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(binding.root)
        binding.tvRegister.setOnClickListener {
            startActivity(Intent(this, RegisterActivity::class.java))
        }
        binding.btnLogin.setOnClickListener {
            val username = binding.etUsername.text.toString()
            val password = binding.etPassword.text.toString()
            val response = LoginRequest(username, password)
            ApiClient.api.login(response).enqueue(object : Callback<ApiResponse> {
                override fun onResponse(
                    call: Call<ApiResponse>,
                    response: Response<ApiResponse>
                ) {
                    if (response.isSuccessful) {
                        val body = response.body()
                        val user = body?.token
                        val prefs = getSharedPreferences("session", MODE_PRIVATE)
                        prefs.edit().apply {
                            putString("token", user.toString())
                            apply()
                        }
                        startActivity(Intent(this@LoginActivity, MainActivity::class.java))
                    }
                    else {
                        Toast.makeText(this@LoginActivity, "salah", Toast.LENGTH_SHORT).show()

                    }
                }

                override fun onFailure(
                    call: Call<ApiResponse>,
                    t: Throwable
                ) {
                    Toast.makeText(this@LoginActivity, "gagal: ${t.message}", Toast.LENGTH_LONG).show()
                }

            })
        }
    }
}