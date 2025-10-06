const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/produk/:data", (req, res) => {
  const data = req.params.data
  res.send("Halaman Produk" + {data})
})

app.listen(port, () => {
     console.log(`SERVER WEB SUDAH JALAN DI PORT : ${port}`)
})

 