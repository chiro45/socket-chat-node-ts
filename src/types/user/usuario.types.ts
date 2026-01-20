import type { Document } from "mongoose";
import type { TypeRole } from "../role/role.types";

export interface IUser extends Document {
	name: string;
	password: string;
	email: string;
	uid: string;
	img?: string;
	state: boolean;
	role: TypeRole;
	google: boolean;
}
