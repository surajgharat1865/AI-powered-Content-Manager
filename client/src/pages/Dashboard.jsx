import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const [contents, setContents] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "",
    });

    const fetchContents = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/content"
            );

            setContents(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchContents();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:5000/api/content",
                {
                    ...formData,
                    user_id: 3,
                }
            );

            alert("Content created successfully!");

            setFormData({
                title: "",
                content: "",
                category: "",
            });

            fetchContents();
        } catch (error) {
            alert("Error creating content");
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(
                `http://localhost:5000/api/content/${id}`
            );

            fetchContents();
        } catch (error) {
            alert("Error deleting content");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <nav className="bg-emerald-600 text-white p-5 shadow-md">
                <h1 className="text-2xl font-bold">
                    🤖 AI Content Manager
                </h1>
            </nav>

            <div className="max-w-6xl mx-auto p-6">
                {/* Create Content */}
                <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        Create Content
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4"
                    >
                        <input
                            type="text"
                            name="title"
                            placeholder="Content Title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg"
                            required
                        />

                        <input
                            type="text"
                            name="category"
                            placeholder="Category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg"
                        />

                        <textarea
                            name="content"
                            placeholder="Write your content..."
                            value={formData.content}
                            onChange={handleChange}
                            className="w-full p-3 border rounded-lg h-32"
                            required
                        />

                        <button
                            className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition"
                        >
                            Save Content
                        </button>
                    </form>
                </div>

                {/* Content List */}
                <h2 className="text-2xl font-bold mb-4">
                    📄 Content Library
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {contents.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl shadow-lg p-5"
                        >
                            <h3 className="text-xl font-bold mb-2">
                                {item.title}
                            </h3>

                            <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm mb-3">
                                {item.category}
                            </span>

                            <p className="text-gray-600 mb-4">
                                {item.content}
                            </p>

                            <button
                                onClick={() =>
                                    handleDelete(item.id)
                                }
                                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;