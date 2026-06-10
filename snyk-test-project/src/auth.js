const crypto = require('crypto')

// Hardcoded secret (CWE-798)
const API_KEY = 'sk_live_8f3a2b1c9d4e5f6071829aabbccddeeff'

// Weak hashing algorithm for passwords (CWE-327)
function weakHash (password) {
  return crypto.createHash('md5').update(password).digest('hex')
}

// Insecure randomness used for a security token (CWE-338)
function getResetToken () {
  let token = ''
  for (let i = 0; i < 16; i++) {
    token += Math.floor(Math.random() * 16).toString(16)
  }
  return token
}

module.exports = { weakHash, getResetToken, API_KEY }
