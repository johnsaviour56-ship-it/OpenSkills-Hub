"use client";

import { useState } from "react";
import { createCourse, updateCourse } from "@/lib/actions/courses";
import type { Course } from "@/types";

type Props = {
  course?: Course;
  trainers: { id: string; full_name: string }[];
};

export default function CourseForm({ course, trainers }: Props) {
  const [error, setError] = useState<string | null>(null);
  const action = course ? updateCourse : createCourse;

  async function handleSubmit(formData: FormData) {
    const result = await action(formData);
    if (result?.error) setError(result.error);
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {course && <input type="hidden" name="id" value={course.id} />}

      <Field label="Title" name="title" required defaultValue={course?.title} />
      <Field label="Description" name="description" defaultValue={course?.description ?? ""} />
      <Field label="Duration (weeks)" name="duration_weeks" type="number" defaultValue={course?.duration_weeks?.toString() ?? ""} />
      <Field label="Start Date" name="start_date" type="date" defaultValue={course?.start_date ?? ""} />
      <Field label="End Date" name="end_date" type="date" defaultValue={course?.end_date ?? ""} />

      <div>
        <label htmlFor="trainer_id" className="block text-sm font-medium text-gray-700">Trainer</label>
        <select id="trainer_id" name="trainer_id" defaultValue={course?.trainer_id ?? ""} className={selectClass}>
          <option value="">None</option>
          {trainers.map((t) => (
            <option key={t.id} value={t.id}>{t.full_name}</option>
          ))}
        </select>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        {course ? "Save Changes" : "Add Course"}
      </button>
    </form>
  );
}

const selectClass =
  "mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

function Field({
  label, name, type = "text", required, defaultValue,
}: {
  label: string; name: string; type?: string; required?: boolean; defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        id={name} name={name} type={type} required={required} defaultValue={defaultValue}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}
