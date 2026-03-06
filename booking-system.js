const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { client, connectRedis } = require("./redisClient");

const app = express();
app.use(express.json());

const TOTAL_TICKETS = 100;

async function initTickets() {
  const exists = await client.exists("tickets");
  if (!exists) {
    await client.set("tickets", TOTAL_TICKETS);
  }
}

app.post("/api/book", async (req, res) => {
  try {
    const tickets = await client.decr("tickets");

    if (tickets < 0) {
      await client.incr("tickets");
      return res.status(400).json({
        success: false,
        message: "Sold out"
      });
    }

    const bookingId = Date.now();

    res.json({
      success: true,
      bookingId,
      remaining: tickets
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  await connectRedis();
  await initTickets();

  app.listen(3000, () => {
    console.log("Booking system running on port 3000");
  });
}

startServer();