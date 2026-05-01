const viewProfile = async (req, res) => {
  {
    try {
      const userId = req.user.userId;
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          message: "user dont exist",
        });
      }
      res.status(200).json({
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }
};

module.exports = viewProfile
