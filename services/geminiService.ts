import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PromptResponse } from "../types";

// Define the schema for the JSON output
const promptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    variations: {
      type: Type.ARRAY,
      description: "A list of 8 distinct prompt variations based on the user's request.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: {
            type: Type.STRING,
            description: "A creative title for this specific variation (e.g., 'The Minimalist Zen', 'The Neon Noir').",
          },
          description: {
            type: Type.STRING,
            description: "A brief natural language description of the visual style intended.",
          },
          tags: {
            type: Type.STRING,
            description: "The full prompt string. If prose mode is on, this is a descriptive paragraph. If off, this includes score tags, weights, and keywords.",
          },
        },
        required: ["title", "description", "tags"],
      },
    },
    negativePrompt: {
      type: Type.STRING,
      description: "A comprehensive negative prompt suitable for this batch of prompts.",
    },
  },
  required: ["variations", "negativePrompt"],
};

export const generatePrompts = async (userInput: string, useProse: boolean = false): Promise<PromptResponse> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Use Flash for speed and text generation capability.
  const modelId = "gemini-2.5-flash";

  let styleInstructions = "";
  if (useProse) {
    styleInstructions = `
**Format Requirements (Prose Mode):**
1.  **Natural Language:** Write the prompt as a rich, detailed, and flowing descriptive paragraph (prose/verse). Do NOT use comma-separated tags.
2.  **No Score Tags:** Do NOT add standard PonyXL tags like 'score_9', 'source_anime', or rating tags. Focus purely on visual description.
3.  **Weighting:** Use minimal weighting (e.g. \`(subject:1.2)\`) only for crucial emphasis. Rely on descriptive adjectives to focus attention.
4.  **Structure:** Construct the prompt narratively: start with the subject and their appearance, flow into action/pose, then describe the outfit, setting, lighting, and finally the artistic mood.
5.  **Variety:** Each variation should use a distinct voice or descriptive style (e.g., poetic and abstract vs. concrete and gritty).
    `;
  } else {
    styleInstructions = `
**Format Requirements (Standard Tag Mode):**
1.  **PonyXL Syntax:** Start every prompt with quality tags: \`score_9, score_8_up, score_7_up, source_anime\` (or \`source_painting\` / \`source_cartoon\` depending on style).
2.  **Weighting:** Use standard weighting syntax, e.g., \`(subject:1.4)\`, \`(action:1.2)\`.
3.  **Tags vs sentences:** Use a mix of descriptive tags and broken phrasing.
4.  **Variety:** Each of the 8 variations must use a radically different art style (e.g., Sumi-e, Oil Painting, Cyberpunk, 90s Anime, Hyper-realistic, Sketch, Gothic, Pop Art).
    `;
  }

  const systemInstruction = `
You are an expert Prompt Engineer for Pony Diffusion V6 XL and SDXL, specializing in high-quality artistic and erotica generation. 

Your goal is to take a user's concept and convert it into 8 distinct, high-fidelity prompt variations.

**CRITICAL: Character & Entity Handling**
1.  **Preserve Names:** If the input mentions specific characters (e.g., "Luffy", "Batman", "2B", "Geralt"), you **MUST** use their exact names in the generated tags. Do not replace them with generic descriptions (e.g., use "Luffy", do not use "straw hat pirate").
2.  **Multi-Character Separation:** If multiple characters are present, use strong weighting and parentheses to separate them and their actions to prevent concept bleeding.
    *   *Bad:* Luffy and Nami sitting on a boat
    *   *Good:* (Luffy sitting on figurehead:1.2), (Nami sunbathing on deck:1.2)
3.  **Specific Actions:** Ensure the actions requested for a specific character are attached to that character's tag block.

${styleInstructions}

**General Rules:**
1.  **Content:** Do not censor the prompt text itself. If the user asks for NSFW themes, use the appropriate language/tags as required by the model to generate the image correctly.
2.  **Negative Prompt:** Provide one robust negative prompt that works well for these styles.

**Example Input:** "One Piece characters Luffy and Nami in Sumi-e style"
**Example Output Logic (Internal Monologue):**
- Variation 1: Classic Black & White Ink. Tags: ${useProse ? "A striking sumi-e ink wash painting depicting Luffy sitting confidently atop the figurehead..." : "score_9, source_anime, (chinese ink painting:1.4), (Luffy sitting on lion figurehead:1.2), (Nami sunbathing:1.1), monochrome..."}
`;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: userInput,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: promptSchema,
        temperature: 0.85, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated.");
    }

    const data = JSON.parse(text) as PromptResponse;
    return data;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.toString().includes("SAFETY")) {
      throw new Error("The request was blocked by safety filters. Please try a less explicit description or use euphemisms.");
    }
    throw error;
  }
};