package com.example.lat3.ui.adapter

import android.content.Context
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.lat3.databinding.ItemListAdminBinding
import com.example.lat3.model.AdminResponse
import com.example.lat3.model.admins

class ListAdminAdapter (
    private val context: Context, private var list: MutableList<admins>
): RecyclerView.Adapter<ListAdminAdapter.ViewHolder>() {
    inner class ViewHolder(val binding: ItemListAdminBinding): RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val binding = ItemListAdminBinding.inflate(
            LayoutInflater.from(parent.context),
            parent,
            false
        )

        return ViewHolder(binding)
    }

    override fun getItemCount() = list.size

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val admins = list[position]

        holder.binding.apply {
            tvAUsername.text = admins.username
            tvACreatedAt.text = "Created at: ${admins.created_at}"
            tvALastLogin.text = "Last login at: ${admins.last_login_at}"
        }
    }

    fun update(newList: List<admins>) {
        list.clear()
        list.addAll(newList)
        notifyDataSetChanged()
    }
}