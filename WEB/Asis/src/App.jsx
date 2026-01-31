import React from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Login from './pages/Auth/Login'
import ProtectedRoute from './services/ProtectedRoute'
import Dashboard from './pages/Home/Dashboard'
import Register from './pages/Auth/Register'
import User from './pages/User/User'
import CreateUser from './pages/User/CreateUser'
import Admin from './pages/Admin/Admin'
import UpdateUser from './pages/User/UpdateUser'
import Games from './pages/Games/Games'
import CreateGame from './pages/Games/CreateGame'
import DetailGame from './pages/Games/DetailGame'
import Profile from './pages/Profile/Profile'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile/:username" element={<Profile />} />
          
          <Route path="/games/index" element={<Games />} />
          <Route path="/game/create" element={<CreateGame />} />
          <Route path="/game/detail/:slug" element={<DetailGame />} />
        </Route>

        <Route element={<ProtectedRoute allowedRole={["administrator"]}/>}>
          <Route path="/admins" element={<Admin /> } />
          <Route path="/users" element={<User /> } />
          <Route path="/users/create" element={<CreateUser /> } />
          <Route path="/users/edit/:id/:usernameD" element={<UpdateUser /> } />
        </Route>
      </Routes>
    </Router>
  )
}
