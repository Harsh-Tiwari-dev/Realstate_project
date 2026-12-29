
import Property from "../models/propertymodel.js";
import { extractPropertyFilters } from "../services/ai.service.js";

export const aiPropertySearch = async (req, res) => {
  try {

    // Check AI feature switch
    if (process.env.AI_SEARCH_ENABLED !== "true") {
      return res.status(503).json({
        success: false,
        message: "AI property search is currently disabled"
      });
    }

    // Get user query
    const { query } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a property search query"
      });
    }

    if (query.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Search query is too long"
      });
    }

    // Extract filters using AI
    const filters = await extractPropertyFilters(query.trim());

    // Build MongoDB query
    const mongoQuery = {};

    if (filters.location) {
      const escapedLocation = filters.location.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      mongoQuery.location = {
        $regex: escapedLocation,
        $options: "i"
      };
    }

    if (
      filters.minPrice !== null ||
      filters.maxPrice !== null
    ) {
      mongoQuery.price = {};

      if (filters.minPrice !== null) {
        mongoQuery.price.$gte = filters.minPrice;
      }

      if (filters.maxPrice !== null) {
        mongoQuery.price.$lte = filters.maxPrice;
      }
    }

    if (filters.bedrooms !== null) {
      mongoQuery.bedrooms = filters.bedrooms;
    }

    if (filters.parking !== null) {
      mongoQuery.parking = filters.parking;
    }

    if (filters.propertyType !== null) {
      mongoQuery.propertyType = filters.propertyType;
    }

    // Find matching properties
    const properties = await Property.find(mongoQuery)
      .populate("owner", "name email")
      .limit(20);

    res.status(200).json({
      success: true,
      message: "AI property search completed",
      filters,
      totalProperties: properties.length,
      properties
    });

  } catch (error) {

    console.error("AI Search Error:", error);

    res.status(500).json({
      success: false,
      message: "AI property search failed"
    });
  }
};
