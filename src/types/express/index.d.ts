import { IUser } from "app/modules/user/user.interface";
import { IJwtPayload } from "../jwtPayload";

declare global {
  namespace Express {
    interface User extends IUser {}
    interface Request {
      user?: IJwtPayload| IUser;
    }
  }
}
