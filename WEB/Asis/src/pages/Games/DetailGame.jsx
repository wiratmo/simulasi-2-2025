import React, { useEffect, useState } from "react";
import Main from "../Layouts/Main";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function DetailGame() {
    const [game, setGame] = useState({});
    const [loading, setLoading] = useState({});
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const {slug} = useParams();

    const fetchGame = async () => {
        setLoading(true);

        try {
            const res = await api.get(`/game/${slug}`);

            console.log(res.data);

            setGame(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGame();
    }, [slug]);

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

            <div className="container">
                <div className="mt-4 mb-4">
                    <img src={`http://192.168.106.99${game.thumbnail}` } />
                    <h4>Slug : {game.slug}</h4>
                    <h4>Title : {game.title}</h4>
                    <p>description : {game.description}</p>
                    <p>thumbnail : {game.thumbnail}</p>
                    <p>uploadTimestamp : {game.uploadTimestamp}</p>
                    <p>author : {game.author}</p>
                    <p>scoreCount : {game.scoreCount}</p>
                    <p>gamePath : {game.gamePath}</p>
                </div>


                <button
                    onClick={() => navigate("/games/index")}
                    className="btn btn-secondary"
                >
                    Kembali
                </button>
            </div>

        </>
    );
}
