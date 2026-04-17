export const roleMiddleware = (roles: number[]) => {
  return (req: any, res: any, next: any) => {
    const userRole = req.user?.roleId;

    if (!roles.includes(userRole)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  };
};