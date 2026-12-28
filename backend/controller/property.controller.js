import Property from "../models/property.model.js";
import User from "../models/user.model.js";

export const createProperty = async (req, res) => {
  //console.log("REQ.FILE:", req.file);
  try {
    const { title, description, location, price, bedrooms, bathrooms,status, owner, host } = req.body;

    /*const imageUrl = await uploadOnCloudinary(req.file.path);
     if (!imageUrl) {  
      return res.status(500).json({
        message: "Image upload failed",
      });
     }*/

    const property = await Property.create({
      title,
      description,
      location,
      price,
      bedrooms,
      bathrooms,
      status: "available",
      owner: req.userid,
      host: req.userid,
    });

    res.status(201).json({
      message: "Property created successfully",
      property,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllProperties = async (req, res) => {
  try {

    const property = await Property.findById(req.params.id);
        if (property.owner.toString() === req.userid.toString()) {
      return res.status(400).json({
        message: "You cannot able to see your own property"
      });
    }


    const properties = await Property.find().populate(
      "host",
      "name email"
    );

    res.status(200).json({
      properties,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      "host",
      "name email"
    );

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    res.status(200).json({
      property,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    if (property.host.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this property",
      });
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Property updated successfully",
      property: updatedProperty,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Property
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    if (property.host.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this property",
      });
    }

    await Property.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Property deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};