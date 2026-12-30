import ApiError from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const verifyAdmin = asyncHandler(async (req, res, next) => {
    if (req.user?.role !== "Admin") {
        throw new ApiError(403, "only admin can perform this action")
    }
    next()
})

export { verifyAdmin }