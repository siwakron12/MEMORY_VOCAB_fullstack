const jwt = require('jsonwebtoken');

exports.auth = async (req, res, next) => {
    try {
        const token = req.headers["authtoken"];
        if (!token) {
            return res.status(400).json({ message: "No token provided" });
        }

        const decoded = await jwt.verify(token, 'jwtsecret');
        req.user = decoded;
        console.log(req.user);
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        } else {
            console.log(error);
            return res.status(401).json({ message: "Invalid token" });
        }
    }
};
