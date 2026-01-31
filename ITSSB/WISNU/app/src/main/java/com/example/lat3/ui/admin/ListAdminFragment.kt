package com.example.lat3.ui.admin

import android.content.Context
import android.os.Bundle
import android.util.Log
import androidx.fragment.app.Fragment
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.lat3.R
import com.example.lat3.databinding.FragmentListAdminBinding
import com.example.lat3.model.AdminResponse
import com.example.lat3.model.admins
import com.example.lat3.network.ApiClient
import com.example.lat3.ui.adapter.ListAdminAdapter
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

// TODO: Rename parameter arguments, choose names that match
// the fragment initialization parameters, e.g. ARG_ITEM_NUMBER
private const val ARG_PARAM1 = "param1"
private const val ARG_PARAM2 = "param2"

/**
 * A simple [Fragment] subclass.
 * Use the [ListAdminFragment.newInstance] factory method to
 * create an instance of this fragment.
 */
class ListAdminFragment : Fragment() {

    private var _binding: FragmentListAdminBinding? = null
    private val binding get() = _binding!!

    private lateinit var adapter: ListAdminAdapter
    private var allAdmins = mutableListOf<admins>()

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        // Inflate the layout for this fragment
        _binding = FragmentListAdminBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        adapter = ListAdminAdapter(requireContext(), mutableListOf())

        binding.rvListAdmin.layoutManager = LinearLayoutManager(requireContext())
        binding.rvListAdmin.adapter = adapter

        val pref = requireContext().getSharedPreferences("AUTH", Context.MODE_PRIVATE)
        val token = pref.getString("TOKEN", "").toString()

        loadData(token)
    }

    private fun loadData(token: String) {

        ApiClient.api.getAdmins("Bearer $token").enqueue(object : Callback<AdminResponse> {
            override fun onResponse(
                call: Call<AdminResponse>,
                response: Response<AdminResponse>
            ) {
                if (response.isSuccessful) {
                    allAdmins = response.body()!!.content.toMutableList()
                    adapter.update(allAdmins)
                }
            }

            override fun onFailure(call: Call<AdminResponse?>, t: Throwable) {
                Log.e("ERROR: ", t.message.toString())
            }
        })
    }

    override fun onDestroy() {
        super.onDestroy()
        _binding = null
    }

}