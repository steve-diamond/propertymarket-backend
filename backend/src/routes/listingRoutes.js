import { Router } from "express";
import {
  createListing,
  deleteListing,
  getListingById,
  listListings,
  listMyListings,
  updateListing
} from "../controllers/listingController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { createListingSchema, updateListingSchema } from "../validators/listingValidator.js";

export const listingRouter = Router();

listingRouter.get("/", listListings);
listingRouter.get("/mine", requireAuth, listMyListings);
listingRouter.get("/:id", getListingById);
listingRouter.post("/", requireAuth, validate(createListingSchema), createListing);
listingRouter.patch("/:id", requireAuth, validate(updateListingSchema), updateListing);
listingRouter.delete("/:id", requireAuth, deleteListing);
