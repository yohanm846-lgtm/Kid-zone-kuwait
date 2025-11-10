import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/book', async (req, res) => {
  const { parentName, childName, childAge, bookingDate, bookingTime, email, phone, message } = req.body;

  if (!parentName || !childName || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'booking@kidzonekuwait.com',
        to: email,
        subject: 'Kid Zone Kuwait Booking Confirmation',
        text: `Hello ${parentName},\n\nYour booking for ${childName} on ${bookingDate} at ${bookingTime} is confirmed.\n\nThanks,\nKid Zone Kuwait`
      })
    });

    if (!response.ok) throw new Error('Failed to send email');

    res.json({ message: "Booking successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));