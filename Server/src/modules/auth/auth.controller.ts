// import { registerUser } from "./auth.service";

// export const register = async (req: any, res: any) => {
//   try {
//     const user = await registerUser(req.body);
//     res.json({ message: "User registered", user });
//   } catch (error) {
//     // res.status(500).json({ error });

//     console.log("ERROR:", error);

//     const errorMessage = error instanceof Error ? error.message : "Unknown error";

//     return res.status(500).json({
//         message: "Something went wrong",
//         error: errorMessage,
//     });

 
//   }

  
// };


import { registerUser, loginUser } from "./auth.service";

export const register = async (req: any, res: any) => {
  try {
    const user = await registerUser(req.body);

    // remove password safely
    const { password, ...userWithoutPassword } = user.dataValues;

    return res.status(201).json({
      message: "User registered successfully",
      user: userWithoutPassword,
    });

  } catch (error) {
    console.log("ERROR:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    return res.status(500).json({
      message: "Something went wrong",
      error: errorMessage,
    });
  }
};

export const login = async (req: any, res: any) => {
  try {
    const { user, token } = await loginUser(req.body);

    const { password, ...userWithoutPassword } = user.dataValues;

    return res.json({
      message: "Login successful",
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    return res.status(400).json({
      message: "Login failed",
      error: errorMessage,
    });
  }
};