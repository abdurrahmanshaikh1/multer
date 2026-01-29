const uploadToImageKit = require("../services/imagekit.service");

const uploadImage = async (req, res) => {
  try {
    const files = req.files;

    const uploadedFiles = await Promise.all(
      files.map(file =>
        uploadToImageKit(file.buffer, file.originalname)
      )
    );

    res.status(200).json({
      message: "Upload successful",
      files: uploadedFiles.map(f => f.url)
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = uploadImage;
