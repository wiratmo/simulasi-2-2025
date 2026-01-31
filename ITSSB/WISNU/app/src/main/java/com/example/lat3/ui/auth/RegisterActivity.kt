package com.example.lat3.ui.auth

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.example.lat3.R
import com.example.lat3.databinding.ActivityRegisterBinding
import com.example.lat3.model.LoginRequest
import com.example.lat3.model.LoginResponse
import com.example.lat3.network.ApiClient
import com.example.lat3.ui.MainActivity
import com.example.lat3.ui.MainPlayerActivity
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class RegisterActivity : AppCompatActivity() {
    private lateinit var binding: ActivityRegisterBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        binding = ActivityRegisterBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnRegister.setOnClickListener {
            val username = binding.etRUsername.text.toString()
            val password = binding.etRPassword.text.toString()

            if (username.isNotEmpty() && password.isNotEmpty()) {
                register(username, password)
            } else {
                toast("Username dan password harus diisi")
            }
        }

        binding.tvLogin.setOnClickListener {
            startActivity(Intent(this, LoginActivity::class.java))
            finish()
        }
    }

    private fun register(username: String, password: String) {
        val request = LoginRequest(username, password)

        ApiClient.api.register(request).enqueue(object : Callback<LoginResponse> {
            override fun onResponse(call: Call<LoginResponse>, response: Response<LoginResponse>) {
                if (response.isSuccessful) {
                    val data = response.body()!!

                    saveToken(data)
                    startActivity(Intent(this@RegisterActivity, MainPlayerActivity::class.java))
                    finish()
                } else {
                    toast("Invalid username or password")
                }


            }

            override fun onFailure(call: Call<LoginResponse>, t: Throwable) {
                toast(t.message.toString())
            }
        })
    }

    private fun saveToken(loginResponse: LoginResponse) {
        val pref = getSharedPreferences("LOGIN", MODE_PRIVATE)

        pref.edit().apply {
            putString("role", loginResponse.token.toString())
            putString("token",loginResponse.token.toString())
            apply()
        }
    }

    private fun toast(msg: String) {
        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
    }
}