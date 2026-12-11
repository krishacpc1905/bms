"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
dotenv_1.default.config();
const app = (0, express_1.default)();
//allows frontend to run at http://localhost:5173 and access the backend server running at http://localhost:9000  
app.use((0, cors_1.default)({
    credentials: true,
    origin: ["http://localhost:5173"],
}));
app.use((0, cookie_parser_1.default)());
// Parse incoming JSON requests into JavaScript objects
app.use(express_1.default.json());
// Global error handler (MUST be after all routes)
//when soewone requests a route  to backend, it respond s with a json message "Welcome to BookMyScreen API"
app.get("/", (, res), {
    res, : .json({
        message: "Welcome to BookMyScreen API",
    })
});
exports.default = app;
//this allows server.ts to import the app and start the server
