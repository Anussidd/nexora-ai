const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "No token provided"
        });
    }

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Invalid token format"
        });
    }

    const token = authHeader.split(" ")[1];
console.log("AUTH HEADER:", authHeader);
    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

    console.log("========== JWT ERROR ==========");
    console.log(error.name);
    console.log(error.message);
    console.log(error);

    return res.status(401).json({
        success: false,
        message: error.message
    });

}

};

module.exports = authMiddleware;