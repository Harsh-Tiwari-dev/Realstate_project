import jwt from "jsonwebtoken";

const gentoken = (userid) => {
  try {
    const token = jwt.sign(
      { userid },
      process.env.JWT_SECRET,
      { expiresIn: "10y" }
    );

    return token;
  } catch (error) {
    throw new Error(`Generate token error: ${error.message}`);
  }
};

export default gentoken;