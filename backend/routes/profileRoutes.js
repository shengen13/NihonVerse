const express = require("express");
const Profile = require("../models/Profile");

const router = express.Router();

/* CREATE PROFILE */
router.post("/", async (req, res) => {
  try {
    const profile = new Profile(req.body);

    await profile.save();

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* GET PROFILE */
router.get("/:email", async (req, res) => {
  try {
    const profile = await Profile.findOne({
      email: req.params.email
    });

    res.json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* UPDATE PROFILE */
router.put("/:email", async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {
        email: req.params.email
      },
      req.body,
      {
        new: true
      }
    );

    res.json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;