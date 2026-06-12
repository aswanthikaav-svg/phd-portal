require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User } = require('../models');

async function seed(){
  try{
    await sequelize.authenticate();
    console.log('DB connected');
    await sequelize.sync();

    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@phd.com';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';

    const existing = await User.findOne({ where: { email: adminEmail } });
    if(existing){
      console.log('Admin user already exists:', adminEmail);
      process.exit(0);
    }

    const hash = await bcrypt.hash(adminPassword, 10);

    const admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      password: hash,
      role: 'Admin',
      isActive: true,
    });

    console.log('Admin user created:', admin.email);
    process.exit(0);
  }catch(err){
    console.error('Seeding failed', err);
    process.exit(1);
  }
}

seed();
