require("dotenv").config();
const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

app.message(async ({ message, say }) => {
  if (!message.text || message.subtype === "bot_message") return;

  console.log("Message:", message.text);

  if (message.text.toLowerCase().includes("hello")) {
    await say(`Hi <@${message.user}>!`);
  }
});

app.command("/ping", async ({ ack }) => {
  console.log("✅ /ping received");
  await ack("pong 🏓");
});

app.command("/hello", async ({ ack, command }) => {
  console.log("✅ /hello received");
  await ack(`Hello <@${command.user_id}> 👋`);
});

(async () => {
  await app.start(3000);
  console.log("⚡ Bot running on port 3000");
})();
