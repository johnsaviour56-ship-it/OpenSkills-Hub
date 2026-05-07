import Link from "next/link";
import { createClient } from "@/supabase/server";

export default async function CoursesPage() {
  const supabase = await createClient();
  const { data: courses } = await supabase
    .from("courses")
    .select("id, title, duration_weeks, start_date, end_date")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Courses</h1>
        <Link
          href="/courses/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Course
        </Link>
      </div>

      {!courses?.length ? (
        <p className="text-sm text-gray-500">No courses yet. Add one to get started.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:shadow-sm"
            >
              <p className="font-medium text-gray-900">{course.title}</p>
              {course.duration_weeks && (
                <p className="mt-1 text-sm text-gray-500">{course.duration_weeks} weeks</p>
              )}
              {course.start_date && (
                <p className="mt-1 text-xs text-gray-400">
                  {course.start_date} → {course.end_date ?? "ongoing"}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
