import { User } from "@models/user";
import jwt, { type JwtPayload } from "jsonwebtoken";

const key = process.env.SECRETORPRIVATEKEY;

export const generarJWT = (uid: string) => {
  return new Promise((res, rej) => {
    const payload = { uid };
    jwt.sign(payload, key || "", { expiresIn: "4h" }, (err, token) => {
      if (err) {
        rej("No se pudo generar el token");
      } else {
        res(token);
      }
    });
  });
};

export const comprobateJWT = async (token: string) => {
  try {
    if (token.length < 10) {
      return null;
    }

    const { uid } = jwt.verify(
      token,
      process.env.SECRETORPRIVATEKEY || "",
    ) as JwtPayload;
    const user = await User.findById(uid);

    if (user) {
      if (user.state) {
        return user;
      } else {
        return null;
      }
    } else {
      return null;
    }
  } catch (_error) {
    return null;
  }
};
