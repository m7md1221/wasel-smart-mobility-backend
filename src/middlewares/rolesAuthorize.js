const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    // check if user exists and  has a role
    const userRole = req.user?.role;

    if (!userRole) {
      return res.status(401).json({        
        message: "Unauthorized: No user data or role found"
      });
    }

    // Check if the role is allowed
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: "Forbidden: You do not have the required permissions"
      });
    }

    next();
  };
};

// A citizen may only name their own user id, in the URL or in the body.
const citizenOnlySelf = (req, res, next) => {
  const target = req.params.userId ?? req.body?.userId;
  if (req.user?.role === "CITIZEN" && Number(target) !== Number(req.user.userId)) {
    return res.status(403).json({
      message: "Forbidden: You can only manage your own subscriptions"
    });
  }
  next();
};

module.exports = { authorizeRole, citizenOnlySelf };