import { createClient } from "@/supabase/server";
import StatCard from "@/components/ui/StatCard";

export default async function DashboardPage() {
  const supabase = await createClient();

  // Fetch counts in parallel
  const [learnersRes, coursesRes, attendanceRes] = await Promise.all([
    supabase
      .from("learners")
      .select("id", { count: "exact", head: true })
      .eq("archived", false),
    supabase.from("courses").select("id", { count: "exact", head: true }),
    supabase.from("attendance").select("present"),
  ]);

  const totalLearners = learnersRes.count ?? 0;
  const totalCourses = coursesRes.count ?? 0;

  const records = attendanceRes.data ?? [];
  const attendancePct =
    records.length > 0
      ? Math.round((records.filter((r) => r.present).length / records.length) * 100)
      : 0;

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Learners" value={totalLearners} />
        <StatCard label="Total Courses" value={totalCourses} />
        <StatCard label="Attendance Rate" value={`${attendancePct}%`} />
      </div>
    </div>
  );
}
