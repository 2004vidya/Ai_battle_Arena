import { success } from "zod";
import runGraph from "./services/graph.ai.service.js";
import express  from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST"],
    credentials:true
}));
app.use(express.json());

app.post("/use-graph",async (req,res)=>{
    const result = await runGraph("write code for factorial of a number")
    res.json(result);
})

app.post("/invoke",async(req,res)=>{
    const {input} =req.body;
    const result = await runGraph(input);
    res.status(200).json({
        message:"Graph invoked successfully",
        success:true,
        result
    });
})



export default app;