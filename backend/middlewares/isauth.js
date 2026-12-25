import jwt from "jsonwebtoken";

export const isauth = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(400).json({ message: "token is not found" });
        }
        
        const verifytoken = await jwt.verify(token, process.env.JWT_SECRET);
        req.userid = verifytoken.userid;
        next();
        
    } catch (error) {
        
        return res.status(400).json({ message: `isauth error ${error}` });
    }
};
export default isauth;