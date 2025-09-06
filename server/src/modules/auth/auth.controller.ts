import { Request, Response } from "express";
import * as authService from "./auth.service";

export async function register(req: Request, res: Response) {
  try {
    const { firstName, lastName, email, password } = req.body;
    const data = await authService.registerUser({
      firstName,
      lastName,
      email,
      password,
    });
    res.status(201).json(data);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const data = await authService.loginUser({ email, password });
    res.status(200).json(data);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}
