import crypto from "node:crypto";
import { ENCRYPTION_SECRET_KEY } from "../../../../config/config.service.js";

const IV_LENGTH = 16;
const ENCRYPT_SEC_KEY = ENCRYPTION_SECRET_KEY;
export const encrypt = async (plaintext) => {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPT_SEC_KEY, iv);
  let encryptedData = cipher.update(plaintext, "utf-8", "hex");
  encryptedData += cipher.final("hex");
  return `${iv.toString("hex")}:${encryptedData}`;
};

export const decrypt = async (encryptedData) => {
  let [iv, encryptedText] = encryptedData.split(":");
  const binaryLike = Buffer.from(iv, "hex"); //used to decrypt data
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    ENCRYPT_SEC_KEY,
    binaryLike,
  );
  let decryptedData = decipher.update(encryptedText, "hex", "utf-8");
  decryptedData += decipher.final("utf-8");
  return decryptedData;
};
