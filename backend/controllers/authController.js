const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const transporter = require('../config/mail');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

async function register(req, res){
  console.log("BODY:", req.body);
  try{
    const { name, email, password, role } = req.body;
    if(!email || !password) return res.status(400).json({ error: 'email/password required' });
    const existing = await User.findOne({ where: { email } });
    if(existing) return res.status(409).json({ error: 'User exists' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, role: role || 'Scholar' });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ id: user.id, email: user.email, token });
  }catch(err){
    console.error(err);res.status(500).json({ error: 'server error' });
  }
}

async function login(req, res){
  try{
    console.log("LOGIN BODY:", req.body);

    const { email, password } = req.body;

    console.log("EMAIL:", email);

    const user = await User.findOne({ where: { email } });

    console.log("USER:", user);

    if(!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);

    console.log("PASSWORD MATCH:", ok);

    if(!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token });

  }catch(err){
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ error: 'server error' });
  }
}

async function forgotPassword(req, res){
  try{
    const { email } = req.body;
    const user = await User.findOne({ where: { email } });
    if(!user) return res.status(200).json({ message: 'If account exists, reset link sent' });
    const resetToken = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
    const url = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
      try{
        if(transporter && transporter.sendMail){
          await transporter.sendMail({ from: process.env.SMTP_FROM, to: email, subject: 'Password reset', text: `Reset: ${url}` });
        }
      }catch(mailErr){
        console.error('Mail error', mailErr);
      }
      res.json({ message: 'If account exists, reset link sent' });
  }catch(err){
    console.error(err);res.status(500).json({ error: 'server error' });
  }
}

module.exports = { register, login, forgotPassword };
