import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../users/user.model";

export const registerUser = async (data: any) => {

    // console.log("BODY DATA:", data);
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        roleId: data.roleId || 1, // default USER
    });

  return user;
};



export const loginUser = async (data: any) => {
  const user = await User.findOne({ where: { email: data.email } });

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(data.password, user.dataValues.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      id: user.dataValues.id,
      roleId: user.dataValues.roleId,
    },
    "secretkey", // later move to .env
    { expiresIn: "1d" }
  );

  return { user, token };
};