import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path:path.join(process.cwd(),'.env')});
import {Pool} from 'pg'
const app= express();
const port=5000;

const pool =new Pool({
    connectionString:
    `${process.env.CONNECTION_STR}`
})









//parser
app.use(express.json());
app.get('/',(req:Request,res:Response)=>{
    res.send("Hello next level developers!");
})

app.post("/",(req,res)=>{
    console.log(req.body)
    res.status(200).json({
        success:true,
        message:"Api is working"
    })
})



const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      age INT,
      phone VARCHAR(15),
      address TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `)
 await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,

        title VARCHAR(255) NOT NULL,
        description TEXT,
        is_completed BOOLEAN DEFAULT FALSE,
        due_date DATE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()


      )`)






}

  







app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
    initDB()

})

