export interface PromptVariation {
  title: string;
  description: string;
  tags: string; // The raw prompt string
}

export interface PromptResponse {
  variations: PromptVariation[];
  negativePrompt: string;
}

export interface AppState {
  isLoading: boolean;
  error: string | null;
  result: PromptResponse | null;
}
