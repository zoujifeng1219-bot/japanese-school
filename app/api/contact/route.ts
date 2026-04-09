import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, message, goal } = body;

  // TODO: 写入数据库（可选）
  // TODO: 发送邮件到你的邮箱（用 Resend / SendGrid 等）

  return NextResponse.json({ status: "ok" });
}


async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  const res = await fetch("/api/contact", {
    method: "POST",
    body: JSON.stringify({ name, email, goal, message }),
    headers: { "Content-Type": "application/json" },
  });
  if (res.ok) {
    // 显示“提交成功”
  }
}
