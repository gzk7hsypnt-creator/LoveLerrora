
import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL;

app.post("/webhook", async (req, res) => {
  const msg = req.body.message;
  if (!msg) return res.sendStatus(200);

  const chatId = msg.chat.id;

  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      chat_id: chatId,
      text: "❤️ Твоя игра готова",
      reply_markup: {
        inline_keyboard: [[
          { text: "Открыть ❤️", web_app: { url: WEBAPP_URL } }
        ]]
      }
    })
  });

  res.sendStatus(200);
});

app.listen(3000, () => console.log("bot running"));
