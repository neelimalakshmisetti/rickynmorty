require("dotenv").config();
const express = require("express");
const connectDb = require("./config/db");
const authRoute = require("./router/authRoute");
console.log(authRoute);
const characterRoute = require("./router/characterRoute");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDb();

app.use("/api/auth", authRoute);
app.use("/api", characterRoute);

app.get("/", (req, res) => {
    res.json({
        message: "Rick & Morty Character Management API",
        endpoints: {
            auth: {
                register: "POST /api/auth/register",
                login: "POST /api/auth/login",
                getMe: "GET /api/auth/me (Protected)"
            },
            characters: {
                getAll: "GET /api/characters",
                getById: "GET /api/characters/:id",
                getByStatus: "GET /api/characters/status/:status",
                create: "POST /api/characters (Protected, with image)",
                update: "PUT /api/characters/:id (Protected)",
                delete: "DELETE /api/characters/:id (Protected)"
            }
        }
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Something went wrong!",
        error: err.message
    });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
    console.log(`🚀 Rick & Morty API server running on port ${PORT}`);
});