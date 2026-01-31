import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Main from "../pages/layout/Main";
import Register from "../pages/Register";
import User from "../pages/User";
import Admin from "../pages/Admin";
import AddUser from "../pages/AddUser";
import UserEdit from "../pages/UserEdit";
import GameList from "../pages/GameList";
import GameDetail from "../pages/GameDetail";
import Profil from "../pages/Profil";
import GameAdd from "../pages/GameAdd";

export default function RouteList() {
    const IsLogin = ({ children, allowedRole }) => {
        const token = localStorage.getItem('token')
        const role = localStorage.getItem('role')

        if (!token) return <Navigate to={'/login'} replace />
        if (!allowedRole.includes(role)) return <Navigate to={'/'} replace />

        return children
    }
    return (
        <Routes>
            <Route path={'/login'} element={
                <Login />
            } />
            <Route path={'/register'} element={
                <Register />
            } />
            <Route path={'/'} element={
                <IsLogin allowedRole={["user", "administrator"]}>
                    <Main>
                        <Home />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/admins'} element={
                <IsLogin allowedRole={["administrator"]}>
                    <Main>
                        <Admin />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/users'} element={
                <IsLogin allowedRole={["administrator"]}>
                    <Main>
                        <User />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/users/add'} element={
                <IsLogin allowedRole={["administrator"]}>
                    <Main>
                        <AddUser />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/users/:usernameParam/:user_id'} element={
                <IsLogin allowedRole={["administrator"]}>
                    <Main>
                        <UserEdit />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/users/:username'} element={
                <IsLogin allowedRole={["administrator", "user"]}>
                    <Main>
                        <Profil />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/games'} element={
                <IsLogin allowedRole={["administrator", "user"]}>
                    <Main>
                        <GameList />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/games/add'} element={
                <IsLogin allowedRole={["administrator", "user"]}>
                    <Main>
                        <GameAdd />
                    </Main>
                </IsLogin>
            } />
            <Route path={'/games/:slug'} element={
                <IsLogin allowedRole={["administrator", "user"]}>
                    <Main>
                        <GameDetail />
                    </Main>
                </IsLogin>
            } />
        </Routes>
    )
} 