import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);

      // Here you would integrate with an email service like Nodemailer
      // For now, we'll just log the message
      console.log("Contact form submission:", {
        name: message.name,
        email: message.email,
        subject: message.subject,
        message: message.message,
      });

      // In a real implementation, send email here
      // await sendEmail({
      //   to: "eskhmelev@gmail.com",
      //   from: message.email,
      //   subject: message.subject || "Neue Nachricht von Website",
      //   text: `Von: ${message.name} (${message.email})\n\n${message.message}`,
      // });

      res.status(201).json({
        success: true,
        message: "Nachricht wurde erfolgreich gesendet!",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Validierungsfehler",
          errors: error.errors,
        });
      } else {
        console.error("Error sending contact message:", error);
        res.status(500).json({
          success: false,
          message: "Fehler beim Senden der Nachricht. Bitte versuchen Sie es später erneut.",
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
