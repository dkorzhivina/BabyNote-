import express from "express"; import cors from "cors"; import fetch from "node-fetch";
const app = express(); app.use(cors());
const NOTES_URL = process.env.NOTES_URL || "http://service-a:3001/api/notes";
app.get("/api/stats", async (req,res)=>{
  try{ const r=await fetch(NOTES_URL); const d=await r.json();
       res.json({notesCount:(d?.notes||[]).length, at:new Date().toISOString()}); }
  catch(e){ res.status(500).json({error:String(e)}); }
});
app.listen(process.env.PORT||3002, ()=>console.log("service-b on 3002"));
