import "module-alias/register";
import dotenv from "dotenv";
import app from "./app/app";

dotenv.config();
const PORT = Number(process.env.PORT) || 3000;
const server = app.listen(PORT, () => {
   console.log(`Server running on port ${process.env.PORT || 3000}`);
});

export default server;
