import { NextResponse } from "next/server";
import { supabase } from "../../lib/supabase";

export async function POST(req: Request) {
  console.log("LOG-RESULT API HIT");

  try {
    const body = await req.json();
    console.log("BODY:", body);

    const { answers, primary, secondary } = body;

    if (!answers || !primary) {
      return NextResponse.json(
        { error: "Missing data" },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("quiz_results")
      .insert({
        answers,
        primary_result: primary,
        secondary_result: secondary ?? null,
      });

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Logging failed" },
      { status: 500 }
    );
  }
}