import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { promises as fs } from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const address = formData.get("address") as string;
    const city = formData.get("city") as string;
    const state = formData.get("state") as string;
    const contact = formData.get("contact") as string;
    const emailid = formData.get("emailid") as string;
    const imageFile = formData.get("image") as File | null;

    let imageName = "";

    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadsDir = path.join(process.cwd(), "public", "schoolImages");
      await fs.mkdir(uploadsDir, { recursive: true });

      imageName = `${Date.now()}-${imageFile.name}`;
      const filePath = path.join(uploadsDir, imageName);
      await fs.writeFile(filePath, buffer);
    }

    await query(
      "INSERT INTO schools (name, address, city, state, contact, image, emailid) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, imageName, emailid]
    );

    return NextResponse.json({ message: "School added" }, { status: 200 });
  } catch (err) {
    console.error("Add school error:", err);
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}
