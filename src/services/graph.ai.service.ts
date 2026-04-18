import { HumanMessage } from "@langchain/core/messages";
import { StateSchema, MessagesValue,StateGraph, START, END, type Messages, ReducedValue , type GraphNode,type CompiledStateGraph} from "@langchain/langgraph";
import {geminiModel,mistralModel,cohereModel} from "./models.service.js"
import {z} from "zod";
import { createAgent, providerStrategy } from "langchain";

const state= new StateSchema({
    problem:z.string().default(""),
    solution_1:z.string().default(""),
    solution_2:z.string().default(""),
    judge_recommendation:z.object({
        solution1_score:z.number().min(0).max(10),
        solution2_score:z.number().min(0).max(10),
        solution_1_reasoning:z.string().default(""),
        solution_2_reasoning:z.string().default(""),
    }).default({
        solution1_score:0,
        solution2_score:0,
        solution_1_reasoning:"",
        solution_2_reasoning:"",
    })
})

const solutionNode:GraphNode<typeof state> =async (state)=>{
    const [mistral_solution,cohere_solution] = await Promise.all([
        mistralModel.invoke(state.problem),
        cohereModel.invoke(state.problem),

    ])
    return{
        solution_1:mistral_solution.content,
        solution_2:cohere_solution.content,
    }
}

const judgeNode:GraphNode<typeof state> =async (state)=>{
    const {problem,solution_1,solution_2}= state;
    const judge = createAgent({
        model:geminiModel,
        systemPrompt:`
        You are a judge in an AI Battle Arena.
        You will be given two solutions to the same problem.
        You need to compare them and decide which one is better and
        give each a score between 0 and 10 and also give a reasoning for each score.
        
        
        `,
        tools:[],
        responseFormat:providerStrategy(z.object({
            solution1_score:z.number().min(0).max(10),
            solution2_score:z.number().min(0).max(10),
            solution_1_reasoning:z.string(),
            solution_2_reasoning:z.string(),
        }))
    })
   
    const judgeResponse = await judge.invoke({
        messages:[
            new HumanMessage(`
                Problem: ${problem}
                Solution 1: ${solution_1}
                Solution 2: ${solution_2}
                Please evaluate the solutions and return the result in the specified format.
            `)
        ]
    })
    
    const {
        solution1_score,
        solution2_score,
        solution_1_reasoning,
        solution_2_reasoning

    } = judgeResponse.structuredResponse;
    
    return{
        judge_recommendation:{
            solution1_score,
            solution2_score,
            solution_1_reasoning,
            solution_2_reasoning,
        },
    }
}

const graph = new StateGraph(state)
    .addNode("solution",solutionNode)
    .addNode("judge_node",judgeNode)
    .addEdge(START,"solution")
    .addEdge("solution","judge_node")
    .addEdge("judge_node",END)
    .compile();

export default async function runGraph(problem:string){
    const result = await graph.invoke({
        problem:problem
    })

    console.log(result);
    return result;
}