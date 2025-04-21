import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

// Simplified server setup for better startup performance
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Reduced middleware complexity for faster startup
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) {
    log(`${req.method} ${req.path}`);
  }
  next();
});

(async () => {
  try {
    // Send a ready signal as soon as possible
    const port = 5000;
    const server = await registerRoutes(app);
    
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      log(`serving on port ${port}`);
    });
    
    // Set up error handling
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      console.error("Server error:", err);
      res.status(status).json({ message });
    });

    // Global error handlers
    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });

    // Set up vite after the server is already listening
    setTimeout(async () => {
      try {
        if (app.get("env") === "development") {
          await setupVite(app, server);
          log("Vite setup completed");
        } else {
          serveStatic(app);
          log("Static assets setup completed");
        }
      } catch (error) {
        console.error("Error setting up assets:", error);
      }
    }, 0);
  } catch (error) {
    console.error("Fatal server error:", error);
  }
})();
