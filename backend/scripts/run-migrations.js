const fs = require('fs');
require('dotenv').config();

async function run(){
  const sql = fs.readFileSync(__dirname + '/../migrations/create_schema.sql', 'utf8');

  // Prefer DATABASE_URL if provided; otherwise use individual DB_* env vars
  try{
    // Use mysql2 for MySQL
    const mysql = require('mysql2/promise');
    const connectionConfig = {};
    if(process.env.DATABASE_URL && process.env.DATABASE_URL.startsWith('mysql')){
      // If DATABASE_URL provided (mysql://user:pass@host:port/db)
      connectionConfig.uri = process.env.DATABASE_URL;
    }else{
      connectionConfig.host = process.env.DB_HOST || 'localhost';
      connectionConfig.port = process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306;
      connectionConfig.user = process.env.DB_USER || process.env.DB_USERNAME || 'root';
      connectionConfig.password = process.env.DB_PASSWORD || process.env.DB_PASS || '';
      connectionConfig.database = process.env.DB_NAME || process.env.DATABASE || '';
    }

    const conn = await mysql.createConnection({
      host: connectionConfig.host,
      port: connectionConfig.port,
      user: connectionConfig.user,
      password: connectionConfig.password,
      database: connectionConfig.database,
      multipleStatements: true
    });
    await conn.query(sql);
    console.log('Migrations ran (MySQL)');
    await conn.end();
  }catch(err){
    console.error('Migration error', err);
    process.exitCode = 1;
  }
}

run();
