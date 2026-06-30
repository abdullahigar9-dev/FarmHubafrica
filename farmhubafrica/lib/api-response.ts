import { NextResponse } from "next/server";

export function success(data: unknown, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function failure(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status });
}

export function withErrorHandling<T extends unknown[]>(handler: (...args: T) => Promise<NextResponse>) {
  return async (...args: T) => {
    try {
      return await handler(...args);
    } catch (error) {
      console.error("API error:", error);
      return failure("Internal server error", 500);
    }
  };
}
