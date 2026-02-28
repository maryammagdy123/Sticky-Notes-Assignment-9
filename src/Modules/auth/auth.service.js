import {
  compare,
  ConflictException,
  encrypt,
  hash,
  InvalidCredentialsException,
} from "../../common/utils/index.js";
import { userRepo } from "../../DB/Repository/index.js";
export const checkEmailExistence = async (email) => {
  const emailExist = await userRepo.findOne({ email });
  if (emailExist) return true;
};

export const signup = async (data) => {
  let { name, email, password, phone, age } = data;
  //check user existence => create user
  const isEmailExist = await checkEmailExistence(email);
  if (isEmailExist)
    //if user already exist
    ConflictException({
      message: "User Already Exist , Login instead!",
    });
  //if user is not existing => create user
  //hashing password
  password = await hash(password);
  //encrypting phone
  phone = await encrypt(phone);
  const createdUser = await userRepo.create({
    name,
    email,
    password,
    phone,
    age,
  });
  const safeUser = createdUser.toObject();
  delete safeUser.password;
  return safeUser;
};

export const login = async (data) => {
  let { email, password } = data;
  const user = await userRepo.findOne({ email });
  if (!user)
    InvalidCredentialsException({
      message: "Email or password is incorrect",
    });
  const match = await compare(password, user.password);
  if (!match)
    InvalidCredentialsException({
      message: "Email or password is incorrect",
    });
  const safeUser = user.toObject();
  delete safeUser.password;
  return safeUser;
};
