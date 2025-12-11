import AppError from "../../errorHelpers/AppError";
import { IAuthProvider, IUser, Role } from "./user.interface";
import httpStatus from "http-status-codes";
import User from "./user.model";
import { JwtPayload } from "jsonwebtoken";


const createUser = async (payload: Partial<IUser>) => {
  if (!payload) {
    throw new AppError(httpStatus.BAD_REQUEST, "Request body is missing");
  }

  const { email, password,role, ...rest } = payload;

  
  const isUserExist = await User.findOne({ email });
  if (isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User already exists");
  }

 

    const authProvider: IAuthProvider = { provider: "credentials", providerId: email as string }

  if (!password) {
    throw new AppError(httpStatus.BAD_REQUEST, "Password is required");
  }



console.log("Incoming payload:", payload);





  const user = await User.create({
  
    ...rest,
    email,
   password,
   auths: [authProvider],
   role

  });

  const userWithoutPassword = user.toObject();
 

  return userWithoutPassword;
};


const getAllUsers = async() =>{
  const users = await User.find().select("-password");
  return users;
}

const updateUser = async (
  userId: string,
  payload: Partial<IUser>,
  decodedToken: JwtPayload
) => {
  // User only can update their own profile
  if (decodedToken.role === Role.USER) {
    if (userId !== decodedToken.userId) {
      throw new AppError(401, "You are not authorized");
    }
  }

  const existingUser = await User.findById(userId);
  if (!existingUser) {
    throw new AppError(404, "User not found");
  }

  // Restrict role, status update for normal users
  if (payload.role || payload.isDeleted || payload.isVerified || payload.status) {
    if (decodedToken.role !== Role.ADMIN) {
      throw new AppError(403, "You are not authorized");
    }
  }

  // password cannot be changed here
  if (payload.password) delete payload.password;
  if (payload.email) delete payload.email;

  // Update allowed profile fields
  const allowedFields = [
    "name",
    "profileImage",
    "bio",
    "travelInterests",
    "visitedCountries",
    "currentLocation",
    "gender",
    "age",
    "socialLinks",
  ];

  for (const key of Object.keys(payload)) {
    if (!allowedFields.includes(key)) {
      delete (payload as any)[key];
    }
  }

  const updatedUser = await User.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  });

  return updatedUser;
};

const getSingleUser = async (id: string) => {
  const user = await User.findById(id).select("-password");

  if (!user) {
    throw new AppError(404, "User not found");
  }

  return user;
};

const getMe = async (userId: string) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new AppError(404, "User not found");
  }

  return user;
};


export const UserServices = {
  createUser,
   getAllUsers,
   updateUser,
    getSingleUser,
    getMe
   
 

};