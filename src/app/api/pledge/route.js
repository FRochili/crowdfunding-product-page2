// src/app/api/pledge/route.js
import { NextResponse } from 'next/server';
import { supabase } from '../lib/supabase'; // Ensure this path is correct!

export async function POST(request) {
    try {
        const body = await request.json();
        const { amount, rewardTitle } = body;

        // 1. TALK TO SUPABASE
        // This inserts a row into your 'pledges' table
        const { data, error } = await supabase
            .from('pledges') 
            .insert([
                { 
                    reward_title: rewardTitle, 
                    amount: parseInt(amount) 
                }
            ])
            .select(); // This returns the newly created row

        // 2. CHECK FOR ERRORS
        if (error) {
            console.error("Supabase error:", error.message);
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        console.log("Data saved successfully:", data);

        return NextResponse.json({ 
            message: "Pledge saved to database!",
            receivedAmount: amount 
        });

    } catch (err) {
        console.error("Server error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}