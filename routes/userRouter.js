const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  // patchUser
} = require("../controllers/carControllers");
 
// GET /user
router.get("/", getAllUser);

// POST /user
router.post("/", createUser);

// GET /user/:carId
router.get("/:carId", getUserById);

// PUT /user/:carId
router.put("/:carId", updateUser);

// DELETE /user/:carId
router.delete("/:carId", deleteUser);

// Update user using PATCH 
// router.patch('/:carId', patchUser)

module.exports = router;
