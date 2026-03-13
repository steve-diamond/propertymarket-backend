import { Conversation } from "../models/Conversation.js";
import { Message } from "../models/Message.js";
import { Listing } from "../models/Listing.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const startConversation = asyncHandler(async (req, res) => {
  const { listingId, recipientUserId } = req.validated.body;

  const listing = await Listing.findById(listingId);
  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  const participants = [req.user._id.toString(), recipientUserId].sort();

  let conversation = await Conversation.findOne({
    listing: listingId,
    participants: { $all: participants, $size: 2 }
  });

  if (!conversation) {
    conversation = await Conversation.create({
      listing: listingId,
      participants
    });
  }

  res.status(201).json(conversation);
});

export const listConversations = asyncHandler(async (req, res) => {
  const conversations = await Conversation.find({ participants: req.user._id })
    .populate("listing", "title imageUrls price currency")
    .populate("participants", "name email")
    .sort({ lastMessageAt: -1 });

  const conversationIds = conversations.map((item) => item._id);
  const latestMessages = await Message.find({ conversation: { $in: conversationIds } })
    .sort({ createdAt: -1 })
    .populate("sender", "name email");

  const latestByConversation = new Map();
  latestMessages.forEach((message) => {
    const key = message.conversation.toString();
    if (!latestByConversation.has(key)) {
      latestByConversation.set(key, message);
    }
  });

  const mapped = conversations.map((conversation) => {
    const peer = conversation.participants.find((participant) => participant._id.toString() !== req.user._id.toString());
    const lastMessage = latestByConversation.get(conversation._id.toString()) || null;

    return {
      id: conversation._id,
      listing: conversation.listing,
      peer: peer
        ? {
            id: peer._id,
            name: peer.name,
            email: peer.email
          }
        : null,
      lastMessage: lastMessage
        ? {
            id: lastMessage._id,
            text: lastMessage.text,
            sender: lastMessage.sender,
            createdAt: lastMessage.createdAt
          }
        : null,
      lastMessageAt: conversation.lastMessageAt,
      createdAt: conversation.createdAt
    };
  });

  res.json(mapped);
});

export const listMessages = asyncHandler(async (req, res) => {
  const conversation = await Conversation.findById(req.params.conversationId);
  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  const canView = conversation.participants.some((participantId) => participantId.toString() === req.user._id.toString());
  if (!canView) {
    throw new ApiError(403, "Not allowed");
  }

  const messages = await Message.find({ conversation: conversation._id }).populate("sender", "name email").sort({ createdAt: 1 });
  res.json(messages);
});

export const sendMessage = asyncHandler(async (req, res) => {
  const { text } = req.validated.body;

  const conversation = await Conversation.findById(req.params.conversationId);
  if (!conversation) {
    throw new ApiError(404, "Conversation not found");
  }

  const canSend = conversation.participants.some((participantId) => participantId.toString() === req.user._id.toString());
  if (!canSend) {
    throw new ApiError(403, "Not allowed");
  }

  const message = await Message.create({
    conversation: conversation._id,
    sender: req.user._id,
    text
  });

  conversation.lastMessageAt = new Date();
  await conversation.save();

  const populated = await message.populate("sender", "name email");
  res.status(201).json(populated);
});
