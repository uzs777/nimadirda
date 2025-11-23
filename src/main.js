import express from "express";
import { config } from "dotenv";
config();

import { connect_db } from "./config/connected_db.js";
import user from "./router/user.routes.js"

const app = express();
const PORT = +process.env.PORT;

app.use(express.json());
await connect_db()
app.use("/users", user)

app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`);

})