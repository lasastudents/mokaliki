import { z } from "zod";

export const enquirySchema = z.object({
  type: z.enum(["quote", "contact"]),
  name: z.string().trim().min(2, "Please enter your name").max(120),
  company: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(7, "Please enter a phone number").max(30),
  service: z.string().trim().max(120).optional().default(""),
  location: z.string().trim().max(160).optional().default(""),
  timeline: z.string().trim().max(60).optional().default(""),
  subject: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(10, "Please tell us a little more (10+ characters)").max(5000),
  consent: z.literal(true, { message: "Please accept the privacy policy" }),
  website: z.string().max(0).optional().default(""), // honeypot
});

export type Enquiry = z.infer<typeof enquirySchema>;
