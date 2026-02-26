import { NextResponse } from "next/server";
import { supabase } from "../../lib/supabase";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, message } = body;

        const { error } = await supabase
        .from("audit_signups")
        .insert([{ email, message }]);

        if (error) {
        console.error("Supabase insert error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("API error:", err);
        return NextResponse.json(
        { success: false },
        { status: 500 }
        );
    }
}
