const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

const uploadToImageKit = (buffer, fileName) => {
  return imagekit.upload({
    file: buffer,
    fileName,
    folder: "uploads"
  });
};

module.exports = uploadToImageKit;
