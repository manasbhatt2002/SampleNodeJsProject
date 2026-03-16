// server configs
import app from  "./app.js";
import connectDB from "./configs/db.js"
const PORT = 3000;

await connectDB()
app.listen(PORT, () => {
    console.log("Server started on port", PORT);
})
