import jwt from "jsonwebtoken";
import User from "../models/User.js";

// who are you? Checks the token and loads the current user.
export async function protect(req, res, next) {
    const header = req.headers.authorization || ""
    const taken = header.startsWith("Bearer") ? header.slice(7) : null;
    if (!token) console.log(401,"Please log in");

    let payload;
    try{
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        console.log(401, "Your session has expired. Pleaselog in again");

    };
    const user = await User.findById(payload.id);
    if (!user || !user.active) {
        console.log(401,"Please log in");
    };
    req.user = user;
    next();
};

// what may you do? use after protect
export function authorize(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.use.role)) {
            console.log(403, "You do not have permission to do this");
        }
        next();
    }
}