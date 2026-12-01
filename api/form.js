module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  const { name, email, phone, plan, billing, addons } = req.body || {};
  if (!name || !email || !phone || !plan || !billing) {
    res.status(400).json({ error: "Missing required fields." });
    return;
  }
  res.status(201).json({
    message: "Form data saved successfully!",
    data: { name, email, phone, plan, billing, addons: addons || [] },
  });
};
