const roleMiddleware = (...allowedRoles) => {
    return (req,res,next) => {
        if(!allowedRoles.includes(res.user.role)){
            return res.status(403).json({
                message:"Access denied"
            });
        }
        next();
    };
};