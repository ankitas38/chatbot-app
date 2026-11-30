exports.updateSettings = async (req, res, next) => {
  try {
    const { chatbotName, theme } = req.body;
    if (chatbotName && chatbotName.trim())
      req.user.settings.chatbotName = chatbotName.trim().slice(0, 30);
    if (theme && ["light", "dark"].includes(theme))
      req.user.settings.theme = theme;
    await req.user.save();
    res.json({ settings: req.user.settings });
  } catch (err) {
    next(err);
  }
};