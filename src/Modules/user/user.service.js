import {
  ConflictException,
  decrypt,
  NotFoundException,
} from "../../common/utils/index.js";

import { userRepo } from "../../DB/Repository/index.js";

export const updateUser = async (u_id, data) => {
  //u_id is the verified token
  const id = u_id;
  const { password, ...updatedData } = data;

  //check email
  if (updatedData.email) {
    const existingUser = await userRepo.findOne({ email: updatedData.email });
    if (existingUser && existingUser._id.toString() !== id) {
      ConflictException({ message: "Email already in use!" });
    }
    if (existingUser && existingUser._id.toString() === id) {
      delete updatedData.email;
    }
  }
  //update user
  const updatedUser = await userRepo.findByIdAndUpdate(id, updatedData);
  return updatedData;
};
export const deleteLoggedInUser = async (id) => {
  const isUserExist = await userRepo.findById(id);
  if (!isUserExist) {
    NotFoundException({ message: "User not found ,cannot delete!" });
  }

  return await userRepo.deleteById(id);
};
export const getLoggedInUserProfile = async (id) => {
  const profile = await userRepo.findById(id);
  profile.phone = await decrypt(profile.phone);
  return profile;
};
