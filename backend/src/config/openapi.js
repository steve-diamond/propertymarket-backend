export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "PropertyMarket Mongo API",
    version: "1.0.0",
    description: "REST API for listings, auth, chat, payments and admin operations."
  },
  servers: [
    {
      url: "http://localhost:5000/api/v1",
      description: "Local development"
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  },
  paths: {
    "/auth/register": { post: { summary: "Register user" } },
    "/auth/login": { post: { summary: "Login user" } },
    "/auth/request-email-otp": { post: { summary: "Request email OTP" } },
    "/auth/verify-email-otp": { post: { summary: "Verify email OTP" } },
    "/auth/me": { get: { summary: "Get current user", security: [{ bearerAuth: [] }] } },
    "/listings": {
      get: { summary: "List listings" },
      post: { summary: "Create listing", security: [{ bearerAuth: [] }] }
    },
    "/listings/mine": { get: { summary: "List my listings", security: [{ bearerAuth: [] }] } },
    "/listings/{id}": {
      get: { summary: "Get listing by id" },
      patch: { summary: "Update listing", security: [{ bearerAuth: [] }] },
      delete: { summary: "Delete listing", security: [{ bearerAuth: [] }] }
    },
    "/payments": { post: { summary: "Create payment", security: [{ bearerAuth: [] }] } },
    "/payments/mine": { get: { summary: "List my payments", security: [{ bearerAuth: [] }] } },
    "/payments/{id}/complete": { post: { summary: "Mark payment complete", security: [{ bearerAuth: [] }] } },
    "/chat/conversations": {
      get: { summary: "List conversations", security: [{ bearerAuth: [] }] },
      post: { summary: "Start conversation", security: [{ bearerAuth: [] }] }
    },
    "/chat/conversations/{conversationId}/messages": {
      get: { summary: "List messages", security: [{ bearerAuth: [] }] },
      post: { summary: "Send message", security: [{ bearerAuth: [] }] }
    },
    "/admin/dashboard": { get: { summary: "Admin dashboard", security: [{ bearerAuth: [] }] } },
    "/admin/users": { get: { summary: "List users", security: [{ bearerAuth: [] }] } },
    "/admin/users/{userId}/block": { post: { summary: "Block user", security: [{ bearerAuth: [] }] } },
    "/admin/users/{userId}/unblock": { post: { summary: "Unblock user", security: [{ bearerAuth: [] }] } },
    "/admin/payments": { get: { summary: "List all payments", security: [{ bearerAuth: [] }] } },
    "/admin/listings": { get: { summary: "List listings for moderation", security: [{ bearerAuth: [] }] } },
    "/admin/listings/{listingId}/approve": { post: { summary: "Approve listing", security: [{ bearerAuth: [] }] } },
    "/admin/listings/{listingId}/reject": { post: { summary: "Reject listing", security: [{ bearerAuth: [] }] } }
  }
};
