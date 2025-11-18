import dotenv from "dotenv";
dotenv.config(); // ✅ must come FIRST

import app from "./app";
import connectDB from "./config/db";
import { errorHandler } from "./middlewares/errorHandler";

const PORT = process.env.PORT || 5000;

// ✅ Connect to MongoDB before starting the server
connectDB().then(() => {
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
