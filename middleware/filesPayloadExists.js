const filesPayloadExists = (req, res, next) => {
    if (!req.files) {
        return res.status(400).json({ status: "error" , message: "No files uploaded" });
    }
    next();
}

module.exports = filesPayloadExists;