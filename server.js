const SECRET = "mysecretkey123";
const jwt = require("jsonwebtoken");
function logout() {
    sessionStorage.removeItem("login");
    window.location.href = "login.html";
}
let isLoggedIn = false;
const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://shivpalr58_db_user:Shivpal123@cluster0.bro8xbi.mongodb.net/firstdb?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const inquirySchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    message: String,

      createdAt: {
        type: Date,
        default: Date.now
      }
});

const Inquiry = mongoose.model("Inquiry", inquirySchema);

app.get("/", (req, res) => {
    res.send("Rajputana Travels Backend Running");
});

app.get("/packages", (req, res) => {

    const packages = [
        {
            city: "Jaipur",
            price: 4999
        },
        {
            city: "Udaipur",
            price: 7999
        },
        {
            city: "Jodhpur",
            price: 5999
        },
        {
            city: "Jaisalmer",
            price: 6999
        }
    ];

    res.json(packages);

});

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    console.log(username, password); // DEBUG

    if (username === "admin" && password === "1234") {

        return res.json({
            success: true,
            token: "demo-token"
        });

    } else {
        return res.json({
            success: false
        });
    }
});
app.post("/contact", async (req, res) => {

    const inquiry = new Inquiry(req.body);

    await inquiry.save();

    res.json({
        message: "Inquiry Saved in MongoDB"
    });

});

app.get("/admin", async (req, res) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ message: "No token" });
    }

    try {
        jwt.verify(token, SECRET);

        const data = await Inquiry.find();
        res.json(data);

    } catch (err) {
        res.status(401).json({ message: "Invalid token" });
    }
});

app.delete("/delete/:id", async (req, res) => {

    await Inquiry.findByIdAndDelete(req.params.id);

    res.json({
        message: "Inquiry Deleted"
    });

});

app.put("/update/:id", async (req, res) => {
    try {
        await Inquiry.findByIdAndUpdate(req.params.id, req.body);

        res.json({ message: "Updated Successfully" });
    } catch (err) {
        res.status(500).json({ error: "Update failed" });
    }
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});

