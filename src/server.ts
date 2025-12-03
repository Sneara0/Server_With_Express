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


//users CRUD
app.post("/users",async(req,res)=>{
  const {name,email}=req.body
  try{
    const result=await pool.query(` INSERT INTO users (name,email) VALUES ($1,$2) RETURNING *`,[name,email]);
      res.status(201).json({
      success:true,
      message: 'User created successfully',
      data:result.rows[0]
    })


  }catch(err:any){
    res.status(500).json({
      success:false,
      message: err.message
    })

  }


  

   
})


app.get("/users",async(req,res)=>{

    try{
      const result= await pool.query("SELECT * FROM  users");
      res.status(200).json({

        success:true,
        message:"Users retrived successfully",
        data:result.rows
      })
 
    }catch(err:any){
      res.status(500).json({
        success:false,
        message:err.message,
        details:err
      })

    }

  })


  app.get( "/users/:id",async(req:Request,res:Response)=>{
    // 
    

    try{
      const result=await pool.query(` SELECT * FROM users WHERE id=$1`,[req.params.id])
      console.log(result)

    }catch(err:any){
      res.status(500).json({
        success:false,
        message:err.message
      })

    }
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

