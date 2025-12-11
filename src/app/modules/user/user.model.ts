import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import mongoose, { model, Schema } from "mongoose";
import { IUser, Role, IAuthProvider } from "./user.interface";

const authProviderSchema = new Schema<IAuthProvider>(
  {
    provider: { type: String, required: true },
    providerId: { type: String, required: true },
  },
  { _id: false, versionKey: false }
);

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      select: false, // never return password by default
    },

    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: "other",
    },

    profileImage: {
      type: String, // Cloudinary/ImgBB URL
      default: "",
    },

    bio: {
      type: String,
      default: "",
      maxlength: 300,
    },

    travelInterests: {
      type: [String],
      default: [], // e.g., "hiking", "photography"
    },

    visitedCountries: {
      type: [String],
      default: [],
    },

    currentLocation: {
      type: String,
      default: "",
    },

    isVerified: {
      type: Boolean,
      default: false, // After subscription or KYC
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    // For social login extension
    auths: { type: [authProviderSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

userSchema.set("toJSON", { virtuals: true });
userSchema.set("toObject", { virtuals: true });

userSchema.virtual("sentTransactions", {
  ref: "Transaction",
  localField: "_id",
  foreignField: "from",
});

userSchema.virtual("receivedTransactions", {
  ref: "Transaction",
  localField: "_id",
  foreignField: "to",
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password!, salt);
});

userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateJWT = function (): string {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET || "defaultsecret",
    { expiresIn: "7d" }
  );
};

const User = mongoose.model("User", userSchema);
export default User;
