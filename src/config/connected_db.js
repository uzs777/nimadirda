import { connect } from "mongoose";
import { config } from "dotenv";
config();

export async function connect_db() {
    try {
        const ulr = String(process.env.MONGO_URI)
        await connect(ulr)
        console.log(`tvar qara ulandi :) ${ulr} TVARR `);
    } catch (error) {
        console.error(error)
    }
}