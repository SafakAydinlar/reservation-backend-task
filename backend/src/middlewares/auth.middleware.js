const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization;

  
  if (!authHeader) {
    return res.status(401).json({ error: "Token bulunamadı" });
  }

  
  const [scheme, token] = authHeader.split(" ");
  if (scheme.toLowerCase() !== "bearer" || !token)
 {
    return res.status(401).json({ error: "Geçersiz token formatı" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded token:", decoded);

    req.user = decoded; 

    next();
  } catch (err) {
    return res.status(401).json({ error: "Token doğrulaması başarısız" });
  }
};
