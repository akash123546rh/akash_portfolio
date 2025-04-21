import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import { storage } from "./storage";
import { contactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static files from client/public directory
  app.use('/assets', express.static(path.resolve(process.cwd(), 'client', 'public', 'assets')));
  
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body against schema
      const validatedData = contactMessageSchema.parse(req.body);

      // Store contact message in database
      const savedMessage = await storage.createContactMessage(validatedData);

      // Respond with success
      res.status(200).json({ 
        success: true, 
        message: "Message received successfully", 
        id: savedMessage.id 
      });
    } catch (error) {
      // Handle validation errors
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ 
          success: false, 
          message: validationError.message 
        });
      }

      // Handle other errors
      console.error("Error processing contact form:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to process your message" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
