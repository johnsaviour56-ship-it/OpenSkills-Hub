"use client";

import { useRouter } from "next/navigation";
import { saveAttendance } from "@/lib/actions/attendance";

type Props = {
  courses: { id: string; title: string }[];
  selectedCourse: string | null;
  date: string;
  learners: { id: string; full_name: string }[];
  attendanceMap: Record<string, boolean>;
};

export default function AttendanceSheet({
  courses,
  selectedCourse,
  date,
  learners,
  attendanceMap,
}: Props) {
  const router = useRouter();

  function handleCourseChange(e: React.ChangeEvent<HTMLSelectElement>) {
    router.push(`/attendance?course_id=${e.target.value}&date=${date}`);
  }

  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    router.push(`/attendance?course_id=${selectedCourse}&date=${e.target.value}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <div>
          <label htmlFor="course" className="block text-sm font-medium text-gray-700">Course</label>
          <select
            id="course"
            value={selectedCourse ?? ""}
            onChange={handleCourseChange}
            className="mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={handleDateChange}
            className="mt-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {!learners.length ? (
        <p className="text-sm text-gray-500">No learners enrolled in this course.</p>
      ) : (
        <form action={saveAttendance}>
          <input type="hidden" name="course_id" value={selectedCourse ?? ""} />
          <input type="hidden" name="date" value={date} />
          <input type="hidden" name="learner_ids" value={learners.map((l) => l.id).join(",")} />

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">Learner</th>
                  <th className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wide text-gray-500">Present</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {learners.map((learner) => (
                  <tr key={learner.id}>
                    <td className="px-4 py-3 text-sm text-gray-900">{learner.full_name}</td>
                    <td className="px-4 py-3 text-center">
                      <input
                        type="checkbox"
                        name={`present_${learner.id}`}
                        defaultChecked={attendanceMap[learner.id] ?? false}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="submit"
            className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Save Attendance
          </button>
        </form>
      )}
    </div>
  );
}
