package com.example.lat3.ui

import android.os.Bundle
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.fragment.app.Fragment
import androidx.fragment.app.FragmentManager
import com.example.lat3.R
import com.example.lat3.databinding.ActivityMainBinding
import com.example.lat3.ui.admin.ListAdminFragment
import com.example.lat3.ui.admin.ListUserFragment

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        loadFragment(ListAdminFragment())

        binding.bottomNavigationView2.setOnItemSelectedListener {
            when(it.itemId) {
                R.id.navListAdmin -> loadFragment(ListAdminFragment())
                R.id.navListUser -> loadFragment(ListUserFragment())
            }

            true
        }
    }

    private fun loadFragment(fragment: Fragment) {
        supportFragmentManager.beginTransaction()
            .replace(R.id.frameLayoutAdmin, fragment)
            .commit()
    }
}