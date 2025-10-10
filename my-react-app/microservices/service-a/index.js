import express from "express"; import cors from "cors";
const app = express(); app.use(cors()); app.use(express.json());
const notes = [{id:1,text:"Покормить малыша",createdAt:new Date().toISOString()}];
app.get("/api/notes", (req,res)=>res.json({notes}));
app.post("/api/notes", (req,res)=>{const {text}=req.body||{};
  const n={id:notes.length+1,text:text||"Новая заметка",createdAt:new Date().toISOString()};
  notes.push(n); res.status(201).json(n);
});
app.listen(process.env.PORT||3001, ()=>console.log("service-a on 3001"));
