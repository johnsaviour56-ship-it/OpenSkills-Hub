import Link from "next/link";
import { createClient } from "@/supabase/server";

export default async function LearnersPage() {
  const supabase = await createClient();
  const { data: learners } = await supabase
    .from("learners")
    .select("id, full_name, email, age_range, archived")
    .eq("archived", false)
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Learners</h1>
        <Link
          href="/learners/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Learner
        </Link>
      </div>

      {!learners?.length ? (
        <p className="text-sm text-gray-500">No learners yet. Add one to get started.</p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Age Range</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {learners.map((learner) => (
                <tr key={learner.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{learner.full_name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{learner.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{learner.age_range ?? "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/learners/${learner.id}`} className="text-sm text-blue-600 hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
