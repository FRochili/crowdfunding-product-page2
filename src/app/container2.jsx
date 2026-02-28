"use client";
import { useState, useEffect } from "react";
import ProgressBar from "./progressBar";

export default function Container2({ initialStats }) {
    const [stats, setStats] = useState({
        totalRaised: initialStats?.totalRaised || 0,
        goal: initialStats?.goal || 100000,
        totalBackers: initialStats?.totalBackers || 0,
        daysLeft: initialStats?.daysLeft || 0
    });

    useEffect(() => {
        async function getStats() {
            try {
                const response = await fetch('/api/stats');
                const data = await response.json();

                // Check if the API actually returned data before updating
                if (data && !data.error) {
                    setStats({
                        totalRaised: data.totalRaised ?? initialStats?.totalRaised,
                        totalBackers: data.totalBackers ?? initialStats?.totalBackers,
                        goal: data.goal ?? initialStats?.goal,
                        daysLeft: data.daysLeft ?? initialStats?.daysLeft
                    });
                }
            } catch (error) {
                console.error("Failed to load stats:", error);
            }
        }

        getStats();
    }, [initialStats]); // Added initialStats as a dependency

    return (
        <div className="bg-white relative w-4/5 max-w-xl mx-auto mb-8 px-8 py-12 rounded-md z-1 shadow-md">
            <ul className="list-none text-gray-500 flex flex-col justify-center items-center gap-8 divide-y divide-gray-200 text-center">
                <li className="pb-8">
                    <span className="text-gray-950 font-bold text-3xl">
                        ${(stats.totalRaised || 0).toLocaleString()}
                    </span>
                    <p className="mt-4">of ${(stats.goal || 100000).toLocaleString()} backed</p>
                </li>
                <li className="pb-8">
                    <span className="text-gray-950 font-bold text-3xl">
                        {(stats.totalBackers || 0).toLocaleString()}
                    </span>
                    <p className="mt-4">total backers</p>
                </li>
                <li className="pb-8">
                    <span className="text-gray-950 font-bold text-3xl">
                        {stats.daysLeft}
                    </span>
                    <p className="mt-4">days left</p>
                </li>
            </ul>
            <ProgressBar totalRaised={stats.totalRaised} goal={stats.goal} />
        </div>
    );
}