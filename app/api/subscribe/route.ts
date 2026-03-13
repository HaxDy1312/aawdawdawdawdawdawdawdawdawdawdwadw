import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const { email } = await req.json();

  // Validasi sederhana
  if (!email || !email.includes("@")) {
    return NextResponse.json({ success: false, message: "Email tidak valid" }, { status: 400 });
  }

  // Simpan sementara ke file JSON (untuk testing)
  const filePath = path.join(process.cwd(), "subscribers.json");
  let subscribers = [];
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, "utf-8");
    subscribers = JSON.parse(data);
  }

  // Cek email sudah ada?
  if (subscribers.includes(email)) {
    return NextResponse.json({ success: false, message: "Email sudah terdaftar" }, { status: 400 });
  }

  subscribers.push(email);
  fs.writeFileSync(filePath, JSON.stringify(subscribers, null, 2));

  return NextResponse.json({ success: true, message: "Email berhasil didaftarkan!" });
}