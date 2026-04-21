module.exports = (err, req, res, next) => {
  console.error("🔥 ERROR STACK:", err); // IMPORTANT

  res.status(500).json({
    error: err.message || "Something went wrong"
  });
};