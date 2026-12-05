import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export class InvalidJsonError extends Error {
  constructor() {
    super("Invalid JSON");
    this.name = "InvalidJsonError";
  }
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new InvalidJsonError();
  }
}

export function handleApiError(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status >= 500) {
      console.error("API request failed");
      return jsonError("Something went wrong", 500);
    }
    return jsonError(error.message, error.status);
  }
  if (error instanceof InvalidJsonError) {
    return jsonError(error.message, 400);
  }
  if (error instanceof ZodError) {
    return jsonError(error.issues[0]?.message ?? "Invalid input", 400);
  }

  console.error("API request failed");
  return jsonError("Something went wrong", 500);
}
