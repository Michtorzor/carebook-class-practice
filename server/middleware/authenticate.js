import jwt from "jsonwebtoken";
import User from "../models/User.js";

// who are you? Checks the token and loads the current user.
export async function protect(req, res, next) {
    const header = req.headers.authorization || "";
    const [scheme, token, ...extra] = header.trim().split(/\s+/);
    if (scheme?.toLowerCase() !== "bearer" || !token || extra.length) {
        return res.status(401).json({ message: "Please log in" });
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({ message: "Your session has expired. Please log in again" });
    }
    if (!payload || typeof payload === "string" || !payload.id) {
        return res.status(401).json({ message: "Please log in" });
    }
    const user = await User.findById(payload.id);
    if (!user || !user.active) {
        return res.status(401).json({ message: "Please log in" });
    }
    req.user = user;
    return next();
}

// what may you do? use after protect
export function authorize(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: "You do not have permission to do this" });
        }
        return next();
    };
}