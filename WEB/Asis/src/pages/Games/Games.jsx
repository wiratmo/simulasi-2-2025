import React, { useEffect, useState } from "react";
import Main from "../Layouts/Main";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Games() {
    const navigate = useNavigate();
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(2);
    const [sortBy, setSortBy] = useState("title");
    const [sortDir, setSortDir] = useState("asc");
    const [totalElement, setTotalElement] = useState(0);
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchGames = async () => {
        setLoading(true);

        try {
            const res = await api.get("/games", {
                params: { page, size, sortBy, sortDir },
            });

            console.log(res.data.content);

            setGames(res.data.content);
            setTotalElement(res.data.totalElements);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGames();
    }, [page,size, sortBy, sortDir]);

    const pageCount = Math.ceil(totalElement / size);
    const isLastPage = (page + 1) * size >= totalElement;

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
                <button className="btn btn-primary mb-4" onClick={() => navigate("/game/create")}>Tambah Game</button>

                <div className="d-flex">
                    <div className="me-3">
                        <label className="form-label mb-2">Title</label>
                        <select
                        className="form-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        >
                        <option value="title">title</option>
                        <option value="popular">popular</option>
                        <option value="uploaddate">upload Date</option>
                        </select>
                    </div>
                    <div className="me-3">
                        <label className="form-label mb-2">Direction</label>
                        <select
                        className="form-select"
                        value={sortDir}
                        onChange={(e) => setSortDir(e.target.value)}
                        >
                        <option value="asc">asc</option>
                        <option value="desc">desc</option>
                        </select>
                    </div>
                </div>


                <div className="mt-4 mb-3">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Slug</th>
                                <th>Title</th>
                                <th>Image</th>
                                <th>Description</th>
                                <th>Thumbnail & GamePath</th>
                                <th>author</th>
                                <th>score count</th>
                                <th>upload Time</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {games.map((game, idx) => (
                                <tr key={idx}>
                                    <td>{game.slug}</td>
                                    <td>{game.title}</td>
                                    <td>
                                        <img src={`http://192.168.106.99${game.thumbnail}` } />
                                    </td>
                                    <td>{game.description}</td>
                                    <td className="row">
                                        <span>Thumbnail: {game.thumbnail}</span>
                                        <span>gamepath: {game.gamePath}</span>
                                    </td>
                                    <td>{game.author}</td>
                                    <td>Total Score {game.scoreCount}</td>
                                    <td>{game.uploadTimestamp}</td>
                                    <td className="d-flex">
                                        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/game/detail/${game.slug}`)}>Detail</button>
                                        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/game/detail/${game.slug}`)}>Manage Game</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


                <div className="mt-4 d-flex justify-content-between">
                    <button
                        className="btn btn-primary"
                        disabled={page === 0}
                        onClick={() => setPage(page - 1)}
                    >
                        Prev
                    </button>
                    <span>
                        This is page {page} out of {pageCount} page
                    </span>
                    <button
                        className="btn btn-primary"
                        disabled={isLastPage}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
}
