const jwt = require('jsonwebtoken');
const { userModel } = require('../models/userModel');

const verifyToken = async (req, res, next) => {
    console.log("VERIFY TOKEN HIT");
    console.log("REQUEST TYPE:", typeof req);
    console.log("HEADERS:", req?.headers);
    console.log("AUTH:", req?.get?.("Authorization"));

    try {
        const token = req?.headers?.authorization?.split(" ")[1]; // Bearer token
        console.log("REQ helooop:", req);
        console.log("REQ HEADERS helloooo:", req?.headers);


        const authorization = req?.headers?.authorization;

        console.log("AUTHORIZATION:", authorization);
        // console.log("recive authorization", req.headers.authorization)
        // console.log("token parts", token?.split(".").length)
        // console.log(("recive a token", token))

        if (!token) {
            return res.status(401).json({
                status: 0,
                message: "Access denied. No token provided."
            });
        }

        const decoded = jwt.verify(token, process.env.TOKENKEY);
        console.log("token exist", !!process.env.TOKENKEY)
        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                status: 0,
                message: "Invalid token. User not found."
            });
        }

        req.user = user; // { id }; User info attach kar diya
        next();

    } catch (error) {
        console.log("verify token error ", error)
        return res.status(401).json({
            status: 0,
            message: "Invalid token",
            error: error.message
        });
    }
};

module.exports = { verifyToken };