const express = require('express')
const app = express()

function gcd(x, y) {
  while (y !== 0n) {
    const r = x % y
    x = y
    y = r
  }
  return x
}

function lcm(x, y) {
  return x / gcd(x, y) * y
}

app.get('/bunyodbekabdurahmonov0320_gmail_com', (req, res) => {
  const naturalNumber = /^[1-9]\d*$/

  if (!naturalNumber.test(req.query.x) || !naturalNumber.test(req.query.y)) {
    return res.type('text/plain').send('NaN')
  }

  const x = BigInt(req.query.x)
  const y = BigInt(req.query.y)

  res.type('text/plain').send(lcm(x, y).toString())
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log('Server is running on port ' + port))