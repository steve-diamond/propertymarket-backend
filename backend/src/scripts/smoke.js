const baseUrl = process.env.SMOKE_BASE_URL || "http://localhost:5000/api/v1";

function randomEmail(prefix) {
  return `${prefix}${Math.floor(Math.random() * 100000)}@propertymarket.app`;
}

async function request(path, { method = "GET", token, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const message = data?.message || `${method} ${path} failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}

async function main() {
  const sellerEmail = randomEmail("seller");
  const sellerPassword = "secret123";

  const sellerRegister = await request("/auth/register", {
    method: "POST",
    body: {
      name: "Smoke Seller",
      email: sellerEmail,
      password: sellerPassword,
      phone: "+12025550111"
    }
  });

  const sellerToken = sellerRegister.token;
  const sellerId = sellerRegister.user?.id;

  const otpPayload = await request("/auth/request-email-otp", {
    method: "POST",
    body: { email: sellerEmail }
  });

  await request("/auth/verify-email-otp", {
    method: "POST",
    body: { email: sellerEmail, otp: otpPayload.otp }
  });

  const listing = await request("/listings", {
    method: "POST",
    token: sellerToken,
    body: {
      title: "Smoke Test Apartment",
      description: "Apartment listing created by smoke test flow",
      price: 2500,
      currency: "USD",
      listingType: "property",
      category: "apartments",
      purpose: "rent",
      location: "Central District",
      rooms: 3,
      imageUrls: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"],
      contactName: "Smoke Seller",
      contactPhone: "+12025550111"
    }
  });

  const listingId = listing._id;

  const adminLogin = await request("/auth/login", {
    method: "POST",
    body: {
      email: "admin@propertymarket.app",
      password: "admin1234"
    }
  });

  const adminToken = adminLogin.token;
  const adminId = adminLogin.user?.id;

  await request(`/admin/listings/${listingId}/approve`, {
    method: "POST",
    token: adminToken
  });

  const filteredListings = await request("/listings?minPrice=2000&maxPrice=3000&rooms=3");
  const listingFound = Array.isArray(filteredListings) && filteredListings.some((item) => item._id === listingId);

  if (!listingFound) {
    throw new Error("Approved listing not found in filtered listing query");
  }

  const conversation = await request("/chat/conversations", {
    method: "POST",
    token: sellerToken,
    body: {
      listingId,
      recipientUserId: adminId
    }
  });

  const conversationId = conversation._id;

  await request(`/chat/conversations/${conversationId}/messages`, {
    method: "POST",
    token: sellerToken,
    body: { text: "Hello admin, this is a smoke test message." }
  });

  const messages = await request(`/chat/conversations/${conversationId}/messages`, {
    token: sellerToken
  });

  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error("Chat message flow failed; expected at least one message");
  }

  const dashboard = await request("/admin/dashboard", { token: adminToken });

  console.log("Smoke test passed", {
    baseUrl,
    sellerId,
    listingId,
    conversationId,
    dashboard
  });
}

main().catch((error) => {
  console.error("Smoke test failed:", error.message);
  process.exit(1);
});
