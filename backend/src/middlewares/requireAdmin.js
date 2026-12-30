export const requireAdmin = (req, res, next) => {
  const { ADMIN_KEY } = process.env;

  if (!ADMIN_KEY || req.get("x-admin-key") !== ADMIN_KEY) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
};
