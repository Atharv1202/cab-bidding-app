const Ride = require("../models/Ride");

// Create ride request
const createRide = async (req, res) => {
  try {
    const { pickup, drop } = req.body;

    const ride = await Ride.create({
      rider: req.user.id,
      pickup,
      drop,
    });

    res.status(201).json({
      message: "Ride created",
      ride,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRide };
