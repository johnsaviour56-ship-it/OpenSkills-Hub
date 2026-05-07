import { createClient } from "@/supabase/server";
import CertificateGenerator from "@/components/certificates/CertificateGenerator";

export default async function CertificatesPage() {
  const supabase = await createClient();

  // Get learners with their enrolled course
  const { data: learners } = await supabase
    .from("learners")
    .select("id, full_name, course_id, courses(title, end_date)")
    .eq("archived", false)
    .not("course_id", "is", null)
    .order("full_name");

  return (
    <div>
      <h1 className="mb-2 text-xl font-semibold text-gray-900">Certificates</h1>
      <p className="mb-6 text-sm text-gray-500">
        Generate completion certificates for enrolled learners.
      </p>

      {!learners?.length ? (
        <p className="text-sm text-gray-500">No learners enrolled in any course yet.</p>
      ) : (
        <div className="space-y-3">
          {learners.map((learner) => {
            const course = (Array.isArray(learner.courses) ? learner.courses[0] : learner.courses) as { title: string; end_date: string | null } | null;
            const completionDate = course?.end_date ?? new Date().toISOString().split("T")[0];

            return (
              <div
                key={learner.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{learner.full_name}</p>
                  <p className="text-xs text-gray-500">{course?.title}</p>
                </div>
                <CertificateGenerator
                  learnerName={learner.full_name}
                  courseName={course?.title ?? ""}
                  completionDate={completionDate}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
