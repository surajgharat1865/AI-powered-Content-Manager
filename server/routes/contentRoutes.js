const express = require("express");

const {
    createContent,
    getContents,
    deleteContent
} = require("../controllers/contentController");

const router = express.Router();

router.post("/", createContent);

router.get("/", getContents);

router.delete("/:id", deleteContent);

module.exports = router;