import { createOpenRouter } from "@openrouter/ai-sdk-provider"
import { process } from "zod/v4/core"

//Connnect to OpenRouter LLM provider

export const getLanguageModel = () => {

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        console.log("OPENROUTER KEY IS NOT PROVIDED")

    }

    const BASE_URL = process.env.OPENROUTER_BASE_URL
    const openrouter = createOpenRouter({ api_keys, ...(baseURL ? { baseURL } : {}) })
    return openrouter(process.env.OPENROUTER_MODEL_NAME)
}