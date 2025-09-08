import { config } from "dotenv";
import app from "./app.js";
import cloudinary from "cloudinary";



// load env variables
config({ path: "./config/config.env" });

console.log("Cloudinary Name:", process.env.CLOUDINARY_CLIENT_NAME);
console.log("Cloudinary API:", process.env.CLOUDINARY_CLIENT_API);
console.log("Cloudinary Secret:", process.env.CLOUDINARY_CLIENT_SECRET);


cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLIENT_NAME,
  api_key: process.env.CLOUDINARY_CLIENT_API,
  api_secret: process.env.CLOUDINARY_CLIENT_SECRET,
});

app.listen(process.env.PORT, () => {
  console.log(`✅ Server running at port ${process.env.PORT}`);
});
