import express from "express";
import cors from "cors";
import Database from "better-sqlite3";

const app=express();
app.use(express.json());

app.use(
    cors({
        origin: "http://localhost:5173",
    })
);

//Setting up the DB
const db=new Database("./db.sqlite");
db.pragma("journal_mode=WAL");

db.prepare(`
    CREATE TABLE IF NOT EXISTS responses(
    id TEXT PRIMARY KEY,
    survey_id TEXT NOT NULL,
    answer TEXT NOT NULL,
    submitted_at INTEGER NOT NULL
    )
    `).run();


//defining the constants

const SURVEY =
{
    id: "fixed",
    title:"feedback",
    desc:"What is the household count?",
};

function uid(){
    return Math.random().toString(36).slice(2)+Date.now().toString(36);
}

//defining the api routes
app.get("/",(req,res)=>{
    res.send("Survey API is running.")
});
app.get("/api/status",(req,res)=>{
    res.json({ok:true});
});
app.get("/api/survey",(req,res)=>{
    res.json(SURVEY);
});

app.get("/api/responses",(req,res)=>{
    const rows=db.prepare("SELECT id, survey_id AS surveyId, answer, submitted_at AS submittedAt FROM resp ORDER BY submitted_at DESC").all();
    res.json(rows);
});


//create response
app.post("/api/responses",(req,res)=>{
    const {ans} = req.body || {};
    if(!ans || typeof ans!=="string"|| !ans.trim()){
        return res.status(400).json({error:"answer is required"});
    }
    const now=Date.now();
    const id=uid();
    db.prepare(
        "INSERT INTO resp(id, survey_id, answer, submitted_at) VALUES (?,?,?,?)"
    ).run(id,SURVEY.id,ans.trim(),now);

    const saved={id,surveyId: SURVEY.id, answer:ans.trim(),submittedAt:now};
    res.status(201).json(saved);
});

//begin the server

const PORT=process.env.PORT ||4000;
app.listen(PORT,()=>{
    console.log(`API is listening on http://localhost:${PORT}`);
});