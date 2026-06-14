require("dotenv").config();
let express = require("express");
let cors = require("cors");

let app = express();
let bookingRoutes = require("./routes/bookingRoutes");

app.use(cors());
app.use(express.json());
app.use("/",bookingRoutes);

app.listen(9000,()=>console.log("I am listening"));

let PORT = process.env.PORT||9000;
app.listen(PORT, ()=>{
    console.log("Server running on port" + PORT);
});