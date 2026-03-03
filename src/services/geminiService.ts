import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import { DeckData, DeckSettings, SlideData, AgentStage } from '../types';
import { v4 as uuidv4 } from 'uuid';

const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export class AgentOrchestrator {
  private updateStage: (stage: AgentStage) => void;
  private updateDeck: (deck: DeckData) => void;
  private addMessage: (msg: string) => void;

  constructor(
    updateStage: (stage: AgentStage) => void,
    updateDeck: (deck: DeckData) => void,
    addMessage: (msg: string) => void
  ) {
    this.updateStage = updateStage;
    this.updateDeck = updateDeck;
    this.addMessage = addMessage;
  }

  async generateDeck(topic: string, settings: DeckSettings): Promise<DeckData> {
    try {
      // 1. Clarifying & Researching
      this.updateStage('researching');
      this.addMessage(`Researching topic: "${topic}"...`);
      const research = await this.researchTopic(topic, settings);

      // 2. Outlining
      this.updateStage('outlining');
      this.addMessage(`Creating outline for ${settings.slideCount} slides...`);
      const outline = await this.createOutline(topic, research, settings);

      // 3. Drafting
      this.updateStage('drafting');
      this.addMessage('Drafting slide content...');
      const slides = await this.draftSlides(outline, settings);

      // 4. Visualizing
      this.updateStage('visualizing');
      this.addMessage('Planning visuals and diagrams...');
      const slidesWithVisuals = await this.planVisuals(slides, settings);

      // 5. Reviewing
      this.updateStage('reviewing');
      this.addMessage('Reviewing and polishing content...');
      const finalSlides = await this.reviewDeck(slidesWithVisuals, settings);

      const deck: DeckData = {
        id: uuidv4(),
        settings,
        slides: finalSlides,
      };

      this.updateDeck(deck);
      this.updateStage('complete');
      this.addMessage('Presentation generation complete!');
      return deck;
    } catch (error) {
      console.error('Error generating deck:', error);
      this.updateStage('idle');
      this.addMessage('Error generating presentation. Please try again.');
      throw error;
    }
  }

  private async researchTopic(topic: string, settings: DeckSettings): Promise<string> {
    const ai = getAI();
    const tools: any[] = [];
    if (settings.useSearch) tools.push({ googleSearch: {} });
    if (settings.useMaps) tools.push({ googleMaps: {} });

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: `Research the following topic for a presentation: "${topic}".
      Audience: ${settings.audience}
      Tone: ${settings.tone}
      Provide key concepts, data points, and a general narrative arc.`,
      config: {
        systemInstruction: 'You are an expert researcher gathering information for a high-quality presentation.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
        tools: tools.length > 0 ? tools : undefined,
      }
    });
    return response.text || '';
  }

  private async createOutline(topic: string, research: string, settings: DeckSettings): Promise<any[]> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: `Create a slide-by-slide outline for a presentation on "${topic}".
      Target slide count: ${settings.slideCount}
      Audience: ${settings.audience}
      Tone: ${settings.tone}
      Research Context: ${research}
      `,
      config: {
        systemInstruction: 'You are an expert presentation structurer.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              objective: { type: Type.STRING },
              layout: { type: Type.STRING, description: 'One of: title, title-content, two-column, comparison, section-divider, image-focus' }
            },
            required: ['title', 'objective', 'layout']
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  }

  private async draftSlides(outline: any[], settings: DeckSettings): Promise<SlideData[]> {
    const ai = getAI();
    const slides: SlideData[] = [];
    for (const item of outline) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: `Draft the content for a single slide.
        Slide Title: ${item.title}
        Objective: ${item.objective}
        Layout: ${item.layout}
        Tone: ${settings.tone}
        Density: ${settings.density}
        Include Speaker Notes: ${settings.includeNotes}
        
        Provide the main content (bullet points or short paragraphs) and speaker notes if requested.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              content: { type: Type.STRING, description: 'Markdown formatted content' },
              speakerNotes: { type: Type.STRING }
            },
            required: ['content']
          }
        }
      });
      
      const drafted = JSON.parse(response.text || '{}');
      slides.push({
        id: uuidv4(),
        layout: item.layout as any,
        title: item.title,
        content: drafted.content || '',
        speakerNotes: drafted.speakerNotes,
      });
    }
    return slides;
  }

  private async planVisuals(slides: SlideData[], settings: DeckSettings): Promise<SlideData[]> {
    const ai = getAI();
    if (settings.visualDensity === 'low') return slides;

    const updatedSlides = [...slides];
    for (let i = 0; i < updatedSlides.length; i++) {
      const slide = updatedSlides[i];
      if (slide.layout === 'title' || slide.layout === 'section-divider') continue;
      
      // Decide if visual is needed based on density
      const needsVisual = settings.visualDensity === 'high' || i % 2 === 0;
      
      if (needsVisual) {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Suggest a visual for this slide to enhance understanding.
          Title: ${slide.title}
          Content: ${slide.content}
          
          Provide the type of visual (image, diagram, chart, icon) and a detailed description.`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, description: 'image, diagram, chart, or icon' },
                description: { type: Type.STRING }
              },
              required: ['type', 'description']
            }
          }
        });
        
        const visualPlan = JSON.parse(response.text || '{}');
        if (visualPlan.type && visualPlan.description) {
           let url = `https://picsum.photos/seed/${encodeURIComponent(visualPlan.description.substring(0, 20))}/800/600`;
           
           if (visualPlan.type === 'image') {
             try {
               const imgResponse = await ai.models.generateContent({
                 model: 'gemini-3-pro-image-preview',
                 contents: visualPlan.description,
                 config: {
                   imageConfig: {
                     aspectRatio: settings.aspectRatio,
                     imageSize: settings.imageSize
                   }
                 }
               });
               for (const part of imgResponse.candidates?.[0]?.content?.parts || []) {
                 if (part.inlineData) {
                   url = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                   break;
                 }
               }
             } catch (e) {
               console.error("Failed to generate image", e);
             }
           }

           slide.visual = {
             type: visualPlan.type as any,
             description: visualPlan.description,
             url: url
           };
        }
      }
    }
    return updatedSlides;
  }

  private async reviewDeck(slides: SlideData[], settings: DeckSettings): Promise<SlideData[]> {
    // A simple pass-through for now, but could involve a final LLM critique
    return slides;
  }

  async refineSlide(slide: SlideData, instruction: string): Promise<SlideData> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: `Refine this slide based on the user instruction.
      Instruction: ${instruction}
      Current Title: ${slide.title}
      Current Content: ${slide.content}
      Current Notes: ${slide.speakerNotes || ''}
      `,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            speakerNotes: { type: Type.STRING }
          },
          required: ['title', 'content']
        }
      }
    });
    
    const refined = JSON.parse(response.text || '{}');
    return {
      ...slide,
      title: refined.title || slide.title,
      content: refined.content || slide.content,
      speakerNotes: refined.speakerNotes || slide.speakerNotes,
    };
  }
}

export const regenerateVisual = async (prompt: string, aspectRatio: string = "16:9", imageSize: string = "1K"): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: prompt,
    config: {
      imageConfig: {
        aspectRatio,
        imageSize
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Failed to generate image");
};

export const editSlideVisual = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = getAI();
  const mimeType = base64Image.split(';')[0].split(':')[1];
  const data = base64Image.split(',')[1];

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data, mimeType } },
        { text: prompt },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Failed to edit image");
};

export const animateVisual = async (base64Image: string): Promise<string> => {
  const ai = getAI();
  const mimeType = base64Image.split(';')[0].split(':')[1];
  const data = base64Image.split(',')[1];

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    image: { imageBytes: data, mimeType },
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) throw new Error("Failed to generate video");

  const response = await fetch(downloadLink, {
    method: 'GET',
    headers: {
      'x-goog-api-key': process.env.GEMINI_API_KEY || '',
    },
  });

  if (!response.ok) throw new Error("Failed to fetch video");
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};

export const analyzeImageContext = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = getAI();
  const mimeType = base64Image.split(';')[0].split(':')[1];
  const data = base64Image.split(',')[1];

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: {
      parts: [
        { inlineData: { data, mimeType } },
        { text: prompt },
      ],
    },
  });

  return response.text || '';
};
