import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
  apiKey:process.env.GOOGLE_API_KEY,
})

const getResult = async ()=>{
   const response = await ai.models.generateContent({
    model:"gemini-3-flash-preview",
    contents:"what is react?",
   })
   console.log(response.text);
}
 getResult();