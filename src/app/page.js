import { supabase } from "./api/lib/supabase";
import HomeClient from "./HomeClient";

async function getStats() {
  // 1. Ask for both sets of data at the same time
  const [pledgesRes, projectRes] = await Promise.all([
    supabase.from('pledges').select('amount'),
    supabase.from('project_details').select('*').single() // .single() gets just one row
  ]);

  console.log("Supabase Data:", projectRes.data);

  // 2. Process the Money
  const totalRaised = pledgesRes.data?.reduce((sum, p) => sum + p.amount, 0) || 0;
  const totalBackers = pledgesRes.data?.length || 0;

  // 3. Process the Time (The Math)
  const today = new Date();
  const endDate = new Date(projectRes.data?.end_date || today);
  const diffTime = endDate - today; 
  // We divide the milliseconds by (1000ms * 60s * 60m * 24h) to get days
  const daysLeft = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // 4. Send everything to the Client
  return { 
    totalRaised: totalRaised || 0, 
    totalBackers: totalBackers || 0, 
    daysLeft: daysLeft || 0, 
    goal: projectRes.data?.goal || 100000 
  };
}

export default async function Home() {
  const initialStats = await getStats();

  return <HomeClient initialStats={initialStats} />
}
