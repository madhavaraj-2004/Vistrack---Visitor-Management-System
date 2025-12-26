import crypto from "crypto"

const ADMIN_USER = process.env.ADMIN_USER || "admin"
const ADMIN_PASS = process.env.ADMIN_PASS || "admin"
const ADMIN_SECRET = process.env.ADMIN_SECRET || "change_this_secret"

function signPayload(payload) {
  const json = JSON.stringify(payload)
  const b64 = Buffer.from(json).toString("base64")
  const sig = crypto.createHmac("sha256", ADMIN_SECRET).update(b64).digest("hex")
  return `${b64}.${sig}`
}

function verifyToken(token) {
  if (!token) return null
  const parts = token.split(".")
  if (parts.length !== 2) return null
  const [b64, sig] = parts
  const expected = crypto.createHmac("sha256", ADMIN_SECRET).update(b64).digest("hex")
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return null
  try {
    const json = Buffer.from(b64, "base64").toString("utf8")
    return JSON.parse(json)
  } catch (e) {
    return null
  }
}

export const adminLogin = async (req, res) => {
  const { username, password } = req.body || {}
  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Username and password required" })
  }

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const payload = { username, iat: Date.now() }
    const token = signPayload(payload)
    return res.status(200).json({ success: true, token })
  }

  return res.status(401).json({ success: false, message: "Invalid credentials" })
}

export const requireAdmin = (req, res, next) => {
  const auth = req.headers.authorization || ""
  const match = auth.match(/^Bearer (.+)$/)
  const token = match ? match[1] : null
  const payload = verifyToken(token)
  if (!payload) {
    return res.status(401).json({ success: false, message: "Unauthorized" })
  }
  req.admin = payload
  next()
}
