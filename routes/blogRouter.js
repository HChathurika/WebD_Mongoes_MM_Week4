const express = require("express");
const router = express.Router();

// GET all blogs
router.get("/", (req, res) => {
  res.send("All blogs");
});


// POST create a blog
router.post("/", (req, res) => {
  res.send("Blog created");
});

// GET a blog by ID
router.get("/:id", (req, res) => {
  res.send(`Blog with ID: ${req.params.id}`);
});


// DELETE a blog by ID
router.delete("/:id", (req, res) => {
  res.send(`Blog with ID ${req.params.id} deleted`);
});

module.exports = router;
