const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserRepository = require("../repositories/user.repository");

const AuthService = {

  register: async (name, email, password) => {

    
    const existingUser = await UserRepository.findByEmail(email);
    if (existingUser) {
      throw new Error("Email zaten kayıtlı");
    }

  
    const passwordHash = await bcrypt.hash(password, 10);

   
    const userId = await UserRepository.createUser(name, email, passwordHash);

    
    const token = jwt.sign(
      { id: userId, email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return { userId, token };
  },


  login: async (email, password) => {

    
    const user = await UserRepository.findByEmail(email);
    if (!user) {
      throw new Error("Email veya şifre hatalı");
    }

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Email veya şifre hatalı");
    }

    
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return { user, token };
  }
};

module.exports = AuthService;

