import { Listing } from "../models/Listing.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createListing = asyncHandler(async (req, res) => {
  const payload = req.validated.body;

  const listing = await Listing.create({
    ...payload,
    owner: req.user._id
  });

  res.status(201).json(listing);
});

export const listListings = asyncHandler(async (req, res) => {
  const { category, purpose, listingType, q, status, minPrice, maxPrice, rooms } = req.query;
  const filter = {};

  if (category) filter.category = category;
  if (purpose) filter.purpose = purpose;
  if (listingType) filter.listingType = listingType;
  if (status) {
    filter.status = status;
  } else {
    filter.status = "active";
  }
  if (q) filter.$text = { $search: q };
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (rooms) {
    filter.rooms = Number(rooms);
  }

  const listings = await Listing.find(filter).populate("owner", "name email phone").sort({ createdAt: -1 });
  res.json(listings);
});

export const getListingById = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id).populate("owner", "name email phone");

  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  res.json(listing);
});

export const listMyListings = asyncHandler(async (req, res) => {
  const listings = await Listing.find({ owner: req.user._id }).sort({ createdAt: -1 });
  res.json(listings);
});

export const updateListing = asyncHandler(async (req, res) => {
  const updates = req.validated.body;
  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  const isOwner = listing.owner.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, "You are not allowed to update this listing");
  }

  Object.assign(listing, updates);
  await listing.save();

  res.json(listing);
});

export const deleteListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  const isOwner = listing.owner.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, "You are not allowed to delete this listing");
  }

  await listing.deleteOne();
  res.status(204).send();
});
