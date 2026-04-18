import runGraph from "./services/graph.ai.service.js";
import express  from "express";

const app = express();

app.post("/use-graph",async (req,res)=>{
    const result = await runGraph("write code for factorial of a number")
    res.json(result);
})



export default app;