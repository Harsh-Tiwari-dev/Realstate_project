
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const extractPropertyFilters = async (userQuery) => {

  const response = await openai.responses.create({
    model: "gpt-4o-mini",

    instructions: `
      You are an AI assistant for a real estate website.

      Understand property search queries written in:
     - English
- Hindi
- Hinglish



Users may write Hindi using English letters.

Examples:
- "Aligarh mein ghar chahiye"
- "50 lakh tak ka flat chahiye"
- "Delhi mein parking wala villa"



      Understand the user's property search requirement.

      Extract only these filters:
      - location
      - minPrice
      - maxPrice
      - bedrooms
      - propertyType

      Price must be in Indian Rupees.
      Convert lakh into actual rupee amount.
      Example: 50 lakh = 5000000.

      If a filter is not mentioned, return null.
      Never invent missing information.
      Return only data matching the given JSON schema.
    `,

    input: userQuery,

    text: {
      format: {
        type: "json_schema",
        name: "property_search_filters",
        strict: true,
        schema: {
          type: "object",
          properties: {
            location: {
              type: ["string", "null"]
            },
            minPrice: {
              type: ["number", "null"]
            },
            maxPrice: {
              type: ["number", "null"]
            },
            bedrooms: {
              type: ["integer", "null"]
            },
            parking: {
              type: ["boolean", "null"]
            },
            propertyType: {
              type: ["string", "null"],
              enum: [
                "apartment",
                "house",
                "villa",
                "plot",
                "other",
                null
              ]
            }
          },
          required: [
            "location",
            "minPrice",
            "maxPrice",
            "bedrooms",
            "parking",
            "propertyType"
          ],
          additionalProperties: false
        }
      }
    }
  });

  if (!response.output_text) {
    throw new Error("AI could not understand the search query");
  }

  return JSON.parse(response.output_text);
};
