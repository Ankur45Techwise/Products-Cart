const DataModel = require("../models/dataModel");

const productsModel = new DataModel("products.json");

const getProducts = (req, res) => {
  try {
    let products = productsModel.read();
    const { search, category } = req.query;

    if (search) {
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category && category !== "All") {
      products = products.filter((p) => p.category === category);
    }

    res.json({ products });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { getProducts };
