import React, { useEffect, useState } from 'react'
import Main from '../Layouts/Main'
import api from '../../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function Profile() {
    const [user, setUser] = useState({});

    const [loading, setLoading] = useState({});
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const {username} = useParams();

    const fetchUser = async () => {
        setLoading(true);

        try {
            const res = await api.get(`/users/${username}`);

            console.log(res.data);

            setUser(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, [username]);

    if (loading) {
        return (
        <>
            <Main />

            <h4>Loading....</h4>
        </>
        );
    }

    return (
        <>
            <Main />

            <div className="container mt-4">
                <h1>Username : {user.username}</h1>
                <p>Username : {user.registerTimestamp}</p>
                <p>AuthorGame :</p>
                {user.authorGames.map((u, idx) => (
                    <div className="card" key={idx}>
                        <div className="p-4">
                            <p>Slug : {u.slug}</p>
                            <p>title : {u.title}</p>
                            <p>description : {u.description}</p>
                        </div>
                    </div>
                ))}
                <p>Highscores : </p>
                {user.highscores.map((u, idx) => (
                    <div className="card" key={idx}>
                        <div className="p-4">
                            <h5>Game</h5>
                            <p>Slug : {u.game.slug}</p>
                            <p>title : {u.game.title}</p>
                            <p>description : {u.game.description}</p>
                            <p>score : {u.score}</p>
                            <p>timstamp : {u.timestamp}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
