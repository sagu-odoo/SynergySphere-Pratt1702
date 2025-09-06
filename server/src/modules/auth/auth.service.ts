import db from "../../config/db";
import { hashPassword, comparePassword } from "../../lib/password";
import { generateToken } from "../../lib/jwt";

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

export async function registerUser(input: RegisterInput) {
  const { firstName, lastName, email, password } = input;

  // Check if user exists
  const existing = await db.query("SELECT * FROM users WHERE email=$1", [email]);
  if (existing.rows.length > 0) {
    throw new Error("User already exists");
  }

  const hashedPwd = await hashPassword(password);

  const result = await db.query(
    "INSERT INTO users (first_name, last_name, email, password) VALUES ($1,$2,$3,$4) RETURNING id, first_name, last_name, email",
    [firstName, lastName, email, hashedPwd]
  );

  const user = result.rows[0];
  const token = generateToken(user.id);

  return { user, token };
}

export async function loginUser(input: LoginInput) {
  const { email, password } = input;

  const result = await db.query("SELECT * FROM users WHERE email=$1", [email]);
  if (result.rows.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result.rows[0];
  const isValid = await comparePassword(password, user.password);
  if (!isValid) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user.id);
  return { user: { id: user.id, first_name: user.first_name, last_name: user.last_name, email: user.email }, token };
}
