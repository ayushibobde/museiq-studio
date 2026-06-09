export type Tone = 'Playful' | 'Premium' | 'Emotional' | 'Educational' | 'Futuristic';
export type Format = 'Story Pack' | 'Design Pack' | 'Game Concept' | 'Social Campaign' | 'All-in-One';
export type IQMode = 'Foundry IQ Demo' | 'Local Only';

export interface GenerateRequest {
  idea: string;
  audience: string;
  tone: Tone;
  format: Format;
  iqMode: IQMode;
}

export interface Citation {
  id: string;
  title: string;
  source: string;
  quote: string;
}

export interface CreativePack {
  heroConcept: string;
  tagline: string;
  story: string;
  socialPosts: string[];
  visualDirection: {
    mood: string;
    palette: string[];
    typography: string;
    layout: string;
  };
  interactionIdea: string;
  puzzle: string;
  imagePrompts: string[];
  implementationNotes: string[];
}

export interface GenerateResponse {
  mode: 'local-demo' | 'azure-openai';
  citations: Citation[];
  creativePack: CreativePack;
}
