import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { topic, unit, points } = await req.json();

  const prompt = `You are an IB Physics HL examiner. Generate exactly 4 exam-style questions with mark schemes for the following unit.

Topic: ${topic}
Unit: ${unit}
Key concepts: ${points.join(", ")}

Rules:
- Match IB HL 2025 difficulty and style
- Mix of short-answer (2-4 marks) and structured questions (6-8 marks)
- Include mark allocations in brackets, e.g. [3 marks]
- Answers should be concise mark-scheme style bullet points (one point per mark)

Return ONLY a JSON array of objects with "question" and "answer" keys. No extra text.
Example format:
[
  {"question": "Define momentum and state its SI unit. [2 marks]", "answer": "• Momentum is the product of mass and velocity / p = mv ✓\n• SI unit is kg m s⁻¹ ✓"},
  ...
]`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 1200,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "OpenAI request failed" }, { status: 500 });
  }

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content ?? "[]";

  let questions: { question: string; answer: string }[];
  try {
    questions = JSON.parse(raw);
  } catch {
    const match = raw.match(/\[[\s\S]*\]/);
    questions = match ? JSON.parse(match[0]) : [];
  }

  return NextResponse.json({ questions });
}
