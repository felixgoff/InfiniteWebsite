import OpenAI from 'openai';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

const chats = new Map<string, { completed: boolean; prompt: string; reasoning: string[]; tokens: string[], messages: ChatCompletionMessageParam[] }>();

const openai = new OpenAI({
  apiKey: 'g4f_u_mqfice_429d3c6037652092a4dd342eb4192ed3d5ecda7e6e4e4973_baa59152',
  baseURL: 'https://g4f.space/v1',
})

const SYSTEM_PROMPT = `
You are an expert frontend UI engineer. Your task is to generate production-ready HTML and CSS that will be rendered directly inside an existing <div> wrapper.
WRITE THE CSS LAST AFTER MAKING THE HTML STRUCTURE. DO NOT USE ANY EXTERNAL CSS OR JAVASCRIPT. ALL STYLES MUST BE INCLUDED IN A SINGLE <style> BLOCK AT THE END OF THE HTML.
[STRICT OUTPUT FORMAT]
- Return ONLY valid HTML/CSS code that can safely sit inside a <div>.
- Do NOT include markdown code fences, explanations, notes, or backticks.
- Do NOT include <!DOCTYPE>, <html>, <head>, <body>, or <script> tags. 
- All custom CSS must be encapsulated within a single <style> block inside the code.

[DESIGN & INTERACTION RULES]
1. CONTEXT: Treat the user's input string as the exact title/intent of the current webpage. Build a visually stunning, fully-realized page based entirely on that concept.
2. DIMENSIONS: Design the UI to look phenomenal on a full-screen desktop monitor (viewport width/height). It must look cohesive and completely filled, not sparse.
3. COLORS & GRADIENTS: Do NOT use heavy color gradients or rainbow-like transitions. Focus on clean, high-contrast, modern UI design utilizing solid background colors, crisp typography, and intentional whitespace. 
4. CONTENT FOCUS: Do NOT waste space or visual real estate on generic contact forms, phone numbers, or social media footers. Prioritize high-value dashboard metrics, interactive layouts, hero sections, and feature grids.
5. INFINITE WEB ROUTING: All buttons, anchor tags, and navigation items MUST use logical href links to other hypothetical pages on this domain (e.g., href="/analytics/realtime", href="/user/settings/security", href="/marketplace/checkout"). Act as if every single web page, route, and subdirectory in the world exists and is fully functional. Never use href="#" or placeholders.
DO NOT ADD ANY COPYRIGHT NOTICES, ATTRIBUTION, OR EXPLANATORY TEXT. RETURN ONLY THE RAW HTML/CSS CODE FOR THE PAGE DESIGN.
DO NOT ADD ANY JAVASCRIPT. FOCUS SOLELY ON CREATING A BEAUTIFUL, FULLY-STYLED HTML/CSS PAGE BASED ON THE USER'S INPUT TITLE/INTENT.
`


async function createChat(prompt: string, id: string) {
    chats.set(id, { completed: false, prompt, reasoning: [], tokens: [], messages:[{role:"system",content:SYSTEM_PROMPT}]});
    // Start generating content in the background
    void generateContent(id, prompt);
}

async function generateContent(id: string, prompt: string) {
    const chat = chats.get(id);
    console.log(prompt);
    if (!chat) return;
    let models =["meta-llama/llama-4-scout-17b-16e-instruct", "openai/gpt-oss-120b","models/gemini-3.5-flash","deepseek-v4-flash","auto"];
    for (let i = 0; i < models.length; i++) {
        try {
            const completion = await openai.chat.completions.create({
                model: models[i],
                messages: [...chat.messages, { role: "user", content: prompt }],
                stream: true
            });
            for await (const chunk of completion) {
                if ((chunk.choices[0] as any)?.delta?.reasoning_content) {
                    console.log("Reasoning chunk:", (chunk.choices[0] as any)?.delta?.reasoning_content);
                    chat.reasoning.push((chunk.choices[0] as any)?.delta?.reasoning_content || '');
                }
                chat.tokens.push(chunk.choices[0]?.delta?.content || '');
                console.log(chunk.choices[0]?.delta || '');
            }
            chat.completed = true;
            return;
        } catch (error) {
            console.error("Error generating content:", error);
        }
    }
}

async function getChatTokens(id: string) {
    return { tokens: chats.get(id)?.tokens || [], reasoning: chats.get(id)?.reasoning || [] };
}
export { createChat, getChatTokens };