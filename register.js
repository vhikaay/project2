const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Halaman form register
app.get('/register', function (req, res) {
  res.send(`
    <form action='/register' method='post'>
      <h1>HALAMAN REGISTER</h1>
      <div>
        Email:
        <input type='text' name='email'/>
      </div>

      <div>
        Password:
        <input type='password' name='password'/>
      </div>

      <div>
        Username:
        <input type='text' name='username'/>
      </div>

      <button type='submit'>REGISTER</button>
    </form>
  `);
});

// Proses data form register
app.post('/register', function (req, res) {
  const { email, password, username } = req.body;

  console.log('Data register diterima:', req.body);

  res.send(`
    <h2>Data berhasil diterima!</h2>
    <p>Email: ${email}</p>
    <p>Password: ${password}</p>
    <p>Username: ${username}</p>
  `);
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});