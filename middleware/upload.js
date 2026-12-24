const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const hasCloudinaryConfig =
    process.env.CLOUD_NAME &&
    process.env.CLOUD_API_KEY &&
    process.env.CLOUD_API_SECRET;

let storage;

if (hasCloudinaryConfig) {
    storage = new CloudinaryStorage({
        cloudinary: cloudinary,
        params: {
            folder: "properties",
            allowed_formats: ["jpg", "png", "jpeg", "webp"],
        },
    });
} else {
    const path = require("path");
    const fs = require("fs");

    const uploadDir = path.join(__dirname, "..", "uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, uploadDir);
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            cb(null, uniqueSuffix + "-" + file.originalname);
        },
    });
}

const upload = multer({ storage });

module.exports = upload;