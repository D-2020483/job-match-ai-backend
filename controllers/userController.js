const getProfile = async (req, res) => {
  res.json(req.user);
};

export { getProfile };
