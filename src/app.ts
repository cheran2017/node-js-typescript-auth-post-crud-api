import express, { Application } from "express";
import routes from "./routes";

const app: Application = express();

// Body parser
app.use(express.json());

// Mount routes
app.use("/api", routes);

export default app;
