import * as v from 'valibot';
import { query } from '$app/server';
import { getChatTokens } from '$lib/server/api';

export const getTokens = query.live(v.string(), async function* (slug) {
    while (true) {
        let { tokens, reasoning } = await getChatTokens(slug);
        yield process(tokens.join(''), reasoning.join(''));
        await new Promise(resolve => setTimeout(resolve, 100)); // Poll every second
    }
    // Implementation for fetching tokens
});

function process(tokens: string, reasoning: string) {
    // Process the tokens as needed, for example, you could parse them or format them before sending to the client. 
    tokens = tokens.replaceAll("```html","").replaceAll("```",""); // Example: replace newlines with <br> for HTML rendering
    return { tokens, reasoning };
}