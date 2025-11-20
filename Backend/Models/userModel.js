import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, `First name is required`],
    },
    lastName: {
      type: String,
      required: [true, `Last name is required`],
    },
    email: {
      type: String,
      required: [true, `Email is required`],
      unique: true,
    },
    password: {
      type: String,
      required: [true, `Password is required`],
    },
  },
  { timestamps: true }
);

// Hash the password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    // creating salt
    const salt = await bcrypt.genSalt(10);
    // update the password with this salt
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    console.error(`Error while hashing the password`);
    next(error);
  }
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  try {
    return await bcrypt.compare(enteredPassword, this.password);
  } catch (error) {
    console.log(`Error while comparing the password`);
  }
};

const User = mongoose.model("User", userSchema);

export default User;
