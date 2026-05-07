import { notFound } from "next/navigation";
import { createClient } from "@/supabase/server";
import CourseForm from "@/components/courses/CourseForm";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: course }, { data: trainers }] = await Promise.all([
    supabase.from("courses").select("*").eq("id", id).single(),
    supabase
      .from("profiles")
      .select("id, full_name")
      .in("role", ["admin", "trainer"])
      .order("full_name"),
  ]);

  if (!course) notFound();

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">{course.title}</h1>
      <CourseForm course={course} trainers={trainers ?? []} />
    </div>
  );
}
