import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { InMemoryChatMessageHistory } from "@langchain/core/chat_history";
import dotenv from "dotenv";

dotenv.config();

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3-flash-preview",
    apiKey: process.env.GOOGLE_API_KEY,
});

const history = new InMemoryChatMessageHistory();

const getResult = async () => {
    try {
        // Save messages
        await history.addUserMessage("Hi may name is Pankaj Ranjan Sinha");
        await history.addAIMessage("Nice to meet you Pankaj");

        // Get history
        const messages = await history.getMessages();
        //console.log("Chat History:", messages);
        messages.forEach(item => {
            console.log(item.content);
        });

    } catch (error) {
        console.log("Error:", error);
    }
};

getResult();