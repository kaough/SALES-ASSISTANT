import { GoogleGenAI, Type } from "@google/genai";
import { CustomerProfile, Recommendation, Vehicle } from "../types";

const apiKey = process.env.API_KEY || ''; // Must be set in environment
const ai = new GoogleGenAI({ apiKey });

export const getSmartRecommendations = async (profile: CustomerProfile, inventory: Vehicle[]): Promise<Recommendation[]> => {
  // Use the dynamic inventory passed to the function
  const inventoryContext = inventory.map(v => 
    `${v.stockNumber}: ${v.year} ${v.make} ${v.model} ${v.trim}, $${v.price}, ${v.odometer} miles, ${v.drivetrain}, ${v.exteriorColor}`
  ).join("\n");

  const prompt = `
    You are an expert sales manager at L.B. Smith Ford Lincoln. 
    Analyze this customer profile and the available inventory. 
    Select the TOP 3 vehicles that best match their needs.
    
    Customer Profile:
    ${JSON.stringify(profile)}

    Inventory List:
    ${inventoryContext}

    Rules:
    1. If they want efficiency, prioritize Hybrids/smaller engines.
    2. If they need towing, prioritize Trucks/SUVs with capacity.
    3. Respect budget flexibility but try to stay close.
    4. Provide specific reasoning tied to their "Likes", "Dislikes", and "Priorities".
    5. Compare specifically to their current vehicle (${profile.currentVehicle.year} ${profile.currentVehicle.make} ${profile.currentVehicle.model}) explaining why the new one is an upgrade regarding their specific complaints.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stockNumber: { type: Type.STRING },
              matchScore: { type: Type.NUMBER, description: "Score from 1-100" },
              reasoning: { type: Type.STRING },
              pros: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List 4-5 strong selling points" },
              tradeOffs: { type: Type.ARRAY, items: { type: Type.STRING } },
              comparisonToCurrent: { type: Type.STRING, description: "Direct comparison to their current trade-in" }
            },
            required: ['stockNumber', 'matchScore', 'reasoning', 'pros', 'tradeOffs', 'comparisonToCurrent']
          }
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as Recommendation[];
    }
    return [];
  } catch (error) {
    console.error("Gemini Recommendation Error:", error);
    return [];
  }
};

export const generateSalesPitch = async (profile: CustomerProfile, vehicle: Vehicle): Promise<string> => {
  const prompt = `
    Generate a compelling sales pitch for a salesperson to say to this customer.
    
    Customer Profile: ${JSON.stringify(profile)}
    Vehicle to Sell: ${JSON.stringify(vehicle)}
    
    Requirements:
    - Tone: Consultative, professional, confident.
    - Format: Use a clean bulleted list format for the entire pitch. Do not use long paragraphs. Make it skimmable and easy to read while speaking.
    - Structure:
        * Emotional Hook (acknowledge their current pain point) - use bullets.
        * The Solution (how this car fixes it) - use bullets.
        * Feature Highlight (connect to their top priority) - use bullets.
        * Soft Close (question to advance the sale) - use a single bold line.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate pitch.";
  } catch (error) {
    console.error("Gemini Pitch Error:", error);
    return "Error generating sales pitch. Please try again.";
  }
};

export const getDealSupportAdvice = async (profile: CustomerProfile, currentContext: string): Promise<string> => {
  const prompt = `
    You are a master negotiator for a car dealership.
    Provide coaching to the salesperson.
    
    Customer Profile: ${JSON.stringify(profile)}
    Current Situation/Objection: "${currentContext}"
    
    Provide:
    1. What to say (The Script).
    2. The Strategy (Why this works).
    3. Confidence Booster (One sentence encouragement).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Advice currently unavailable.";
  } catch (error) {
    console.error("Gemini Advice Error:", error);
    return "Error getting advice.";
  }
};

export const getVehicleExpertDetails = async (vehicle: Vehicle): Promise<string> => {
  const prompt = `
    You are the head of product knowledge for Ford and Lincoln.
    Provide a concise but "Expert Level" summary of specs and features for this specific vehicle to help a salesperson sound knowledgeable.
    
    Vehicle: ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}
    Price: ${vehicle.price}
    
    Return a Markdown formatted response with:
    1. **Engine & Performance**: Est. Horsepower, Torque, Towing Capacity (if applicable), MPG estimates.
    2. **Key Tech & Safety**: Standout features for this specific trim level (e.g. Co-Pilot360, Sync 4, Revel Audio).
    3. **Hidden Gems**: One or two cool features customers often miss.
    
    Keep it factual and bulleted.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Expert details unavailable.";
  } catch (error) {
    return "Could not retrieve expert details.";
  }
};

export const askSalesExpert = async (question: string, profile: CustomerProfile, inventory: Vehicle[]): Promise<string> => {
  // Use the dynamic inventory passed to the function
  const inventorySummary = inventory.map(v => 
    `${v.year} ${v.make} ${v.model} ${v.trim} (${v.type}) - $${v.price} - ${v.stockNumber}`
  ).join("\n");

  const prompt = `
    You are a super-intelligent sales assistant for L.B. Smith Ford Lincoln.
    Answer the salesperson's question accurately.
    
    Context:
    - We are in Pennsylvania (PA Tax 6%, Doc Fee $464).
    - Current Customer Name: ${profile.name} (Budget: ${profile.budgetRange}).
    - Full Inventory List:
    ${inventorySummary}

    User Question: "${question}"

    Instructions:
    - If the user asks about inventory availability, CHECK the list provided above.
    - If the user asks about payments, give a rough estimate (rule of thumb: $20 per $1000 financed).
    - If the user asks technical questions, answer as a product expert.
    - **FORMAT:** Use ONLY bullet points. Keep it easy to read. Short sentences.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I couldn't find an answer to that.";
  } catch (error) {
    return "Error connecting to expert AI.";
  }
};
