import { notFound } from "next/navigation";
import { createClient } from "@/supabase/server";
import LearnerForm from "@/components/learners/LearnerForm";
import { archiveLearner } from "@/lib/actions/learners";

export default async function LearnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: learner }, { data: courses }] = await Promise.all([
    supabase.from("learners").select("*").eq("id", id).single(),
    supabase.from("courses").select("id, title").order("title"),
  ]);

  if (!learner) notFound();

  return (
    <div className="max-w-lg">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">
        {learner.full_name}
      </h1>
      <LearnerForm learner={learner} courses={courses ?? []} />

      <form action={archiveLearner} className="mt-6">
        <input type="hidden" name="id" value={learner.id} />
        <button
          type="submit"
          className="text-sm text-red-600 hover:underline"
          onClick={(e) => {
            if (!confirm("Archive this learner?")) e.preventDefault();
          }}
        >
          Archive learner
        </button>
      </form>
    </div>
  );
}
