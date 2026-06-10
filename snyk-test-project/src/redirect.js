// Open redirect (CWE-601): redirect target taken from user input without validation
function safeRedirect (res, target) {
  res.writeHead(302, { Location: target })
  res.end()
}

module.exports = { safeRedirect }
