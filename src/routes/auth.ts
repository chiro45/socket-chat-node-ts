import { Router } from "express";
import { check } from "express-validator";
import {
	googleSignIn,
	login,
	renewToken,
} from "../controllers/auth.controller";
import { validarCampos } from "../middlewares/validar-campos";
import { validateJWT } from "../middlewares/validar-jwt";

export const authRouter: Router = Router();

authRouter.post(
	"/login",
	[
		check("email", "El email es obligatorio").isEmail(),
		check("password", "El password es obligatoria").notEmpty(),
	],
	validarCampos,
	login,
);
authRouter.post(
	"/google",
	[check("id_token", "token necesario").notEmpty()],
	validarCampos,
	googleSignIn,
);
authRouter.get("/", validateJWT, renewToken);
