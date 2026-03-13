import { z } from "zod";

const listingBody = z.object({
  title: z.string().min(5),
  description: z.string().min(10),
  price: z.number().positive(),
  currency: z.string().default("USD"),
  listingType: z.enum(["property", "used_item"]),
  category: z.enum([
    "houses",
    "land",
    "apartments",
    "shops_offices",
    "furniture",
    "electronics",
    "appliances"
  ]),
  purpose: z.enum(["sale", "rent", "lease"]),
  location: z.string().min(2),
  rooms: z.number().int().min(0).optional(),
  imageUrls: z.array(z.string().url()).optional().default([]),
  contactName: z.string().min(2),
  contactPhone: z.string().min(6)
});

export const createListingSchema = z.object({
  body: listingBody,
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const updateListingSchema = z.object({
  body: listingBody.partial().refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required"
  }),
  params: z.object({ id: z.string().min(1) }),
  query: z.object({}).optional()
});
