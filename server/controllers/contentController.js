const db = require("../config/db");

// Create Content
const createContent = (req, res) => {
    const { title, content, category, user_id } = req.body;

    if (!title || !content || !user_id) {
        return res.status(400).json({
            message: "Title, content, and user_id are required"
        });
    }

    db.query(
        "INSERT INTO contents (title, content, category, user_id) VALUES (?, ?, ?, ?)",
        [title, content, category, user_id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Error creating content"
                });
            }

            res.status(201).json({
                message: "Content created successfully",
                contentId: result.insertId
            });
        }
    );
};

// Get All Contents
const getContents = (req, res) => {
    db.query(
        "SELECT * FROM contents",
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Error fetching contents"
                });
            }

            res.status(200).json(results);
        }
    );
};

// Delete Content
const deleteContent = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM contents WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Error deleting content"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Content not found"
                });
            }

            res.status(200).json({
                message: "Content deleted successfully"
            });
        }
    );
};

module.exports = {
    createContent,
    getContents,
    deleteContent
};