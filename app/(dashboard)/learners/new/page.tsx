import { createClient } from "@/supabase/server";
import LearnerForm from "@/components/learners/LearnerForm";

export default async function NewLearnerPage() {
  const supabase = await createClient();
  const { data: courses } = await supabase
    .from("courses")
    .select("id, title")
    .order("title");

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Add Learner</h1>
      <LearnerForm courses={courses ?? []} />
    </div>
  );
}
