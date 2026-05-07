import { createClient } from "@/supabase/server";
import AttendanceSheet from "@/components/attendance/AttendanceSheet";

export default async function AttendancePage({
  searchParams,
}: {
  searchParams: Promise<{ course_id?: string; date?: string }>;
}) {
  const { course_id, date } = await searchParams;
  const supabase = await createClient();

  const { data: courses } = await supabase
    .from("courses")
    .select("id, title")
    .order("title");

  const today = date ?? new Date().toISOString().split("T")[0];
  const selectedCourse = course_id ?? courses?.[0]?.id ?? null;

  let learners: { id: string; full_name: string }[] = [];
  let attendanceMap: Record<string, boolean> = {};

  if (selectedCourse) {
    const [learnersRes, attendanceRes] = await Promise.all([
      supabase
        .from("learners")
        .select("id, full_name")
        .eq("course_id", selectedCourse)
        .eq("archived", false)
        .order("full_name"),
      supabase
        .from("attendance")
        .select("learner_id, present")
        .eq("course_id", selectedCourse)
        .eq("date", today),
    ]);

    learners = learnersRes.data ?? [];
    attendanceMap = Object.fromEntries(
      (attendanceRes.data ?? []).map((r) => [r.learner_id, r.present])
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Attendance</h1>
      <AttendanceSheet
        courses={courses ?? []}
        selectedCourse={selectedCourse}
        date={today}
        learners={learners}
        attendanceMap={attendanceMap}
      />
    </div>
  );
}
