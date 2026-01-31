import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './view/login'
import Home from './view/home'
import Register from './view/register'
import ListAdmin from './view/listAdmin'
import ListUser from './view/listUser'
import Profile from './view/profile'
import CreateUser from './view/createUser'
import EditUser from './view/editUser'
import Games from './view/games'
import DetailGames from './view/detailGames'
import CreateGames from './view/createGames'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/list-admin' element={<ListAdmin/>}/>
        <Route path='/list-user' element={<ListUser/>}/>
        <Route path='/profile/:username/:id' element={<Profile/>}/>
        <Route path='/admin/create-user' element={<CreateUser/>}/>
        <Route path='/admin/edit-user/:username/:id' element={<EditUser/>}/>
        <Route path='/games' element={<Games/>}/>
        <Route path='/games-detail/:slug' element={<DetailGames/>}/>
        <Route path='/games-create' element={<CreateGames/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
