import db from "../config/db";
import { registerUser, loginUser } from "../modules/auth/auth.service";

async function runTests() {
  try {
    console.log("=== Register Test ===");
    const register = await registerUser({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: "password123",
    });
    console.log("Register Success:", register);

    console.log("\n=== Login Test ===");
    const login = await loginUser({
      email: "john@example.com",
      password: "password123",
    });
    console.log("Login Success:", login);

    console.log("\n✅ All tests passed!");
  } catch (err: any) {
    console.error("❌ Test failed:", err.message);
  } finally {
    db.end(); // close DB connection
  }
}

runTests();
