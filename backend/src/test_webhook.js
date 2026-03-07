import crypto from "crypto";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const secret = process.env.RAZORPAY_KEY_SECRET;
const WEBHOOK_URL =
  "https://invoice-hub-nmk1.onrender.com/api/payment/webhook";

// Mock payload for payment.captured
const payload = {
  event: "payment.captured",
  payload: {
    payment: {
      entity: {
        id: "pay_mock_123",
        order_id: "order_mock_123", // Replace with a real order ID from your DB if testing manually
        amount: 50000,
        currency: "INR",
        status: "captured",
      }
    }
  }
};

const bodyString = JSON.stringify(payload);
const signature = crypto
  .createHmac("sha256", secret)
  .update(bodyString)
  .digest("hex");

async function testWebhook() {
  console.log("Sending mock webhook to:", WEBHOOK_URL);
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-razorpay-signature": signature
      },
      body: bodyString
    });

    const data = await response.json();
    console.log("Response Status:", response.status);
    console.log("Response Data:", data);
  } catch (error) {
    console.error("Test Failed:", error);
  }
}

testWebhook();
