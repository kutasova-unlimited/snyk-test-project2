const express = require('express')
const { weakHash, getResetToken, API_KEY } = require('./auth')
const { renderProfile } = require('./profile')
const { safeRedirect } = require('./redirect')

const app = express()
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', key: API_KEY })
})

// Reflected XSS: user input written into HTML response unescaped
app.get('/profile', (req, res) => {
  res.send(renderProfile(req.query.name))
})

// Open redirect: user-controlled location
app.get('/go', (req, res) => {
  safeRedirect(res, req.query.url)
})

// Weak crypto + insecure randomness for a security-sensitive token
app.post('/reset', (req, res) => {
  const token = getResetToken()
  res.json({ token, hashed: weakHash(req.body.password || '') })
})

app.listen(3000, () => {
  console.log('listening on 3000')
})
