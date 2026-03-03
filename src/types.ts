export type LayoutType = 'title' | 'title-content' | 'two-column' | 'comparison' | 'section-divider' | 'image-focus';

export interface SlideData {
  id: string;
  layout: LayoutType;
  title: string;
  content: string; // Markdown or plain text
  speakerNotes?: string;
  visual?: {
    type: 'image' | 'diagram' | 'chart' | 'icon';
    description: string;
    url?: string;
    videoUrl?: string;
  };
  isLocked?: boolean;
}

export interface DeckSettings {
  title: string;
  audience: string;
  useCase: string;
  style: 'minimal' | 'corporate' | 'playful' | 'bold' | 'data-heavy';
  tone: 'formal' | 'informal' | 'storytelling' | 'reporting';
  density: 'light' | 'medium' | 'dense';
  slideCount: number;
  includeNotes: boolean;
  visualDensity: 'low' | 'medium' | 'high';
  imageSize: '1K' | '2K' | '4K';
  aspectRatio: '16:9' | '1:1' | '4:3' | '3:4' | '9:16';
  useSearch: boolean;
  useMaps: boolean;
}

export interface PresentationTemplate {
  id: string;
  name: string;
  description: string;
  settings: Partial<DeckSettings>;
  prompt: string;
  icon: string;
}

export interface DeckData {
  id: string;
  settings: DeckSettings;
  slides: SlideData[];
}

export type AgentStage = 
  | 'idle' 
  | 'clarifying' 
  | 'researching' 
  | 'outlining' 
  | 'drafting' 
  | 'visualizing' 
  | 'reviewing' 
  | 'formatting'
  | 'complete';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}
