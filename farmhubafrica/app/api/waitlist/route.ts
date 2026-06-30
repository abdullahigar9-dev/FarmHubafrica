import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const fallbackPath = path.join(process.cwd(), "data", "waitlist.json");

async function appendFallbackSubmission(name: string, email: string) {
  let entries: Array<{ name: string; email: string }> = [];

  try {
    const current = await fs.readFile(fallbackPath, "utf8");
    entries = JSON.parse(current);
  } catch {
    entries = [];
  }

  entries.push({ name, email });
  await fs.mkdir(path.dirname(fallbackPath), { recursive: true });
  await fs.writeFile(fallbackPath, JSON.stringify(entries, null, 2));
}

export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    try {
      const entry = await prisma.waitlistEntry.create({
        data: {
          name,
          email,
        },
      });

      return NextResponse.json({ success: true, entry });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        return NextResponse.json({ success: true, message: "You are already on the waitlist." });
      }

      await appendFallbackSubmission(name, email);
      return NextResponse.json({ success: true, message: "Saved to the local waitlist backup." });
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}

export async function GET() {
  try {
    const count = await prisma.waitlistEntry.count();
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: 0 });
  }
}
