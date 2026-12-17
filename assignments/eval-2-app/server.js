const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'apartment_maintenance',
  waitForConnections: true,
  connectionLimit: 10
});

// Serve Login page as entry route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// 1. Login endpoint for residents and administrators
app.post('/api/login', async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) {
    return res.status(400).json({ error: 'Username, password, and role are required.' });
  }
  try {
    const [rows] = await pool.query(
      'SELECT user_id, username, role, flat_no FROM users WHERE username = ? AND password = ? AND role = ?',
      [username.trim(), password, role]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials or role.' });
    }
    res.json({ message: 'Login successful', user: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Display apartment details, flat numbers, categories, and monthly charges
app.get('/api/apartments', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT flat_no, block_name, resident_name, category, monthly_charge FROM apartments ORDER BY flat_no'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Submit a maintenance request from the resident complaint form
app.post('/api/requests', async (req, res) => {
  const { flat_no, category, description } = req.body;
  if (!flat_no || !category || !description) {
    return res.status(400).json({ error: 'Flat number, category, and description are required.' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO maintenance_requests (flat_no, category, description, status) VALUES (?, ?, ?, ?)',
      [flat_no, category, description.trim(), 'Pending']
    );
    res.status(201).json({
      message: 'Maintenance request submitted',
      request_id: result.insertId
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4a. Fetch stored maintenance requests
app.get('/api/requests', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT request_id, flat_no, category, description, status, created_at FROM maintenance_requests ORDER BY request_id DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4b. Update maintenance request status (Admin)
app.patch('/api/requests/:id/status', async (req, res) => {
  const { status } = req.body;
  const allowed = ['Pending', 'In Progress', 'Resolved'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }
  try {
    const [result] = await pool.query(
      'UPDATE maintenance_requests SET status = ? WHERE request_id = ?',
      [status, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Maintenance request not found.' });
    }
    res.json({ message: 'Request status updated', status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5a. Fetch maintenance details along with payment information
app.get('/api/maintenance-payments', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        a.flat_no,
        a.block_name,
        a.resident_name,
        a.category,
        a.monthly_charge,
        COALESCE(
          (SELECT r.status FROM maintenance_requests r
           WHERE r.flat_no = a.flat_no
           ORDER BY r.request_id DESC LIMIT 1),
          'No Active Request'
        ) AS request_status,
        COALESCE(p.payment_status, 'Pending') AS payment_status,
        p.payment_date,
        p.transaction_ref
      FROM apartments a
      LEFT JOIN payments p ON a.flat_no = p.flat_no
      ORDER BY a.flat_no
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5b. Record / mark payment as Paid
app.post('/api/payments/:flat_no/pay', async (req, res) => {
  const flatNo = req.params.flat_no;
  const txnRef = 'TXN-' + flatNo + '-' + Date.now().toString().slice(-4);
  try {
    await pool.query(
      'UPDATE payments SET payment_status = "Paid", payment_date = CURDATE(), transaction_ref = ? WHERE flat_no = ?',
      [txnRef, flatNo]
    );
    res.json({ message: 'Payment recorded', flat_no: flatNo, transaction_ref: txnRef });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Apartment Maintenance server running at http://localhost:${PORT}`);
});
