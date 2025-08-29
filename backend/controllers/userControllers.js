const User = require("../models/User");

const getAgents = async (req, res) => {
  try {
    const role = req.query.role;
    const filter = role ? { role } : {};
    const agents = await User.find(filter).select("_id name role");
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch agents" });
  }
};

module.exports = { getAgents };

