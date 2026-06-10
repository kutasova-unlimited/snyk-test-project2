// Reflected XSS (CWE-79): untrusted input concatenated into HTML
function renderProfile (name) {
  return `<html><body><h1>Profile of ${name}</h1></body></html>`
}

module.exports = { renderProfile }
