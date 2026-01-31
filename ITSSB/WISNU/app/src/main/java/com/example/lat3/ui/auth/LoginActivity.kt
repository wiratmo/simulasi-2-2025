package com.example.lat3.ui.auth

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.example.lat3.R
import com.example.lat3.databinding.ActivityLoginBinding
import com.example.lat3.model.LoginRequest
import com.example.lat3.model.LoginResponse
import com.example.lat3.network.ApiClient
import com.example.lat3.ui.MainActivity
import com.example.lat3.ui.MainPlayerActivity
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class LoginActivity : AppCompatActivity() {

    private lateinit var binding: ActivityLoginBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        binding = ActivityLoginBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnLogin.setOnClickListener {
            val username = binding.etLUsername.text.toString()
            val password = binding.etLPassword.text.toString()

            if (username.isNotEmpty() && password.isNotEmpty()) {
                login(username, password)
            } else {
                toast("Username dan password harus diisi")
            }
        }

        binding.tvRegister.setOnClickListener {
            startActivity(Intent(this, RegisterActivity::class.java))
            finish()
        }
    }

    private fun login(username: String, password: String) {
        val request = LoginRequest(username, password)

        ApiClient.api.login(request).enqueue(object : Callback<LoginResponse> {
            override fun onResponse(call: Call<LoginResponse>, response: Response<LoginResponse>) {
                if (response.isSuccessful) {
                    val data = response.body()!!

                    saveToken(data)
                    if (data.role == "administrator") {
                        startActivity(Intent(this@LoginActivity, MainActivity::class.java))
                        finish()
                    } else if (data.role == "user") {
                        startActivity(Intent(this@LoginActivity, MainPlayerActivity::class.java))
                        finish()
                    }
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
        val pref = getSharedPreferences("AUTH", MODE_PRIVATE)

        pref.edit().apply {
            putString("ROLE", loginResponse.token.toString())
            putString("TOKEN",loginResponse.token.toString())
            apply()
        }
    }

    private fun toast(msg: String) {
        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
    }
}