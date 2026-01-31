import React, { useState } from 'react'
import Main from '../Layouts/Main'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api';

export default function CreateGame() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res =  await api.post("/games", {
                title,
                description
            });

            navigate("/games/index");
        } catch (err) {
            console.log(err);
            if(err.response) {
                const data = err.response.data;

                if(data.errors) {
                    const message = Object.values(data.errors).flat().join(" | ");
                    setError(message);
                } else if(data.message) {
                    setError(data.message);
                } else {
                    setError("Terjadi kesalahan server")
                }
            } else if(err.request) {
                setError("Kesalahan server")
            } else {
                setError("Terjadi error");
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Main />

            <div className="container mt-4">
                <h4 className="text-center">Create Games</h4>
                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input
                            className="form-control"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-control"
                            type="text"
                            colSpan="3"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div className="d-flex justify-content-between">
                        <button
                            className="btn btn-primary mt-3"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Submitting..." : "Submit"}
                        </button>
                        <button onClick={() => navigate("/games/index")} className="btn btn-secondary">
                            Kembali
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}
