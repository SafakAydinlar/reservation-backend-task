const AuthService = require("../services/auth.service");

const AuthController = {

  register: async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: "Tüm alanlar zorunludur" });
      }

      const result = await AuthService.register(name, email, password);

      return res.status(201).json({
        message: "Kayıt başarılı",
        userId: result.userId,
        token: result.token
      });

    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  },


  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email ve şifre zorunludur" });
      }

      const result = await AuthService.login(email, password);

      return res.json({
        message: "Giriş başarılı",
        user: result.user,
        token: result.token
      });

    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
};

module.exports = AuthController;