import { serve } from 'https://deno.land/std@0.208.0/http/server.ts'
import Groq from "npm:groq-sdk";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface AnalyzeImageRequest {
  image: string; // base64 encoded image
  timestamp?: number;
}

interface DetectedObject {
  name: string;
  confidence: number;
  description?: string;
}

interface GroqVisionResponse {
  objects: DetectedObject[];
  summary: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { image, timestamp }: AnalyzeImageRequest = await req.json();
    
    if (!image) {
      return new Response(
        JSON.stringify({ error: 'No image provided' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Initialize Groq client
    const groq = new Groq({
      apiKey: Deno.env.get('GROQ_API_KEY') || '',
    });

    if (!groq.apiKey) {
      console.error('GROQ_API_KEY not found in environment variables');
      return new Response(
        JSON.stringify({ error: 'API configuration error' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Create the vision prompt for object detection
    const visionPrompt = `Analyze this image and identify all objects you can see. For each object, provide:
1. The object name
2. A confidence score between 0 and 1 (how certain you are)
3. A brief description
Also provide a summary of the overall scene.
Respond in this exact JSON format:
{
  "objects": [
    {
      "name": "object_name",
      "confidence": 0.95,
      "description": "brief description"
    }
  ],
  "summary": "Overall description of what you see in the image"
}
Be specific and accurate. Only include objects you can clearly identify.`;

    // Call Groq Vision API
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: visionPrompt
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${image}`
              }
            }
          ]
        }
      ],
      model: "llama-3.2-11b-vision-preview",
      temperature: 0.1,
      max_tokens: 1000,
    });

    const responseText = completion.choices[0]?.message?.content;
    
    if (!responseText) {
      throw new Error('No response from Groq API');
    }

    // Parse the JSON response
    let parsedResponse: GroqVisionResponse;
    try {
      // Clean the response text (remove any markdown formatting)
      const cleanedResponse = responseText.replace(/```json\n?|\n?```/g, '').trim();
      parsedResponse = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Failed to parse Groq response:', responseText);
      // Fallback response
      parsedResponse = {
        objects: [
          {
            name: "Unknown Object",
            confidence: 0.5,
            description: "Object detected but could not be classified"
          }
        ],
        summary: "Image analysis completed but detailed classification was not possible."
      };
    }

    // Validate and clean the response
    if (!parsedResponse.objects || !Array.isArray(parsedResponse.objects)) {
      parsedResponse.objects = [];
    }

    // Ensure confidence scores are valid
    parsedResponse.objects = parsedResponse.objects.map(obj => ({
      ...obj,
      confidence: Math.max(0, Math.min(1, obj.confidence || 0.5))
    }));

    if (!parsedResponse.summary) {
      parsedResponse.summary = "Analysis completed successfully.";
    }

    console.log(`Successfully analyzed image with ${parsedResponse.objects.length} objects detected`);
    
    return new Response(
      JSON.stringify(parsedResponse),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  } catch (error) {
    console.error('Error in analyze-image function:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Failed to analyze image',
        details: error.message 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});