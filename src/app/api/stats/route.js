import { NextResponse } from "next/server";
import { supabase } from "@/app/api/lib/supabase"; // Adjust path if needed

export async function GET() {
  try {
    const [pledgesRes, projectRes] = await Promise.all([
      supabase.from('pledges').select('amount'),
      supabase.from('project_details').select('*').single()
    ]);

    // Error handling: If Supabase fails, throw an error so we see it in logs
    if (pledgesRes.error) throw pledgesRes.error;
    if (projectRes.error) throw projectRes.error;

    const totalRaised = pledgesRes.data?.reduce((sum, p) => sum + p.amount, 0) || 0;
    const totalBackers = pledgesRes.data?.length || 0;

    const today = new Date();
    const endDate = new Date(projectRes.data?.end_date || today);
    const diffTime = endDate - today;
    const daysLeft = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    return NextResponse.json({
      totalRaised,
      totalBackers,
      daysLeft,
      goal: projectRes.data?.goal || 100000
    });
  } catch (err) {
    console.error("API Route Error:", err);
    // Returning a proper error object prevents the "Unexpected end of JSON" error
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}