import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import dotenv from "dotenv";

dotenv.config();

const myAI = new ChatGoogleGenerativeAI({
  model: "gemini-3-flash-preview", 
  apiKey: process.env.GOOGLE_API_KEY,
});

const prompt = PromptTemplate.fromTemplate(
  "Explain {topic} in simple Hindi"
);


const chain = prompt.pipe(myAI);

const getResult = async () => {
  try {
    const result = await chain.invoke({ topic: "AI Agent" });
    console.log(result.content);
  } catch (error) {
    console.log("Getting error:", error.message);
  }
};

getResult();