import { createClient } from "@/supabase/server";
import CourseForm from "@/components/courses/CourseForm";

export default async function NewCoursePage() {
  const supabase = await createClient();
  const { data: trainers } = await supabase
    .from("profiles")
    .select("id, full_name")
    .in("role", ["admin", "trainer"])
    .order("full_name");

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Add Course</h1>
      <CourseForm trainers={trainers ?? []} />
    </div>
  );
}
