"use client";

import { useState } from "react";
import { createLearner, updateLearner } from "@/lib/actions/learners";
import type { Learner } from "@/types";

type Props = {
  learner?: Learner;
  courses: { id: string; title: string }[];
};

export default function LearnerForm({ learner, courses }: Props) {
  const [error, setError] = useState<string | null>(null);
  const action = learner ? updateLearner : createLearner;

  async function handleSubmit(formData: FormData) {
    const result = await action(formData);
    if (result?.error) setError(result.error);
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {learner && <input type="hidden" name="id" value={learner.id} />}

      <Field label="Full Name" name="full_name" required defaultValue={learner?.full_name} />
      <Field label="Email" name="email" type="email" required defaultValue={learner?.email} />
      <Field label="Phone" name="phone" defaultValue={learner?.phone ?? ""} />

      <div>
        <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
        <select id="gender" name="gender" defaultValue={learner?.gender ?? ""} className={selectClass}>
          <option value="">Select…</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
          <option value="prefer_not_to_say">Prefer not to say</option>
        </select>
      </div>

      <div>
        <label htmlFor="age_range" className="block text-sm font-medium text-gray-700">Age Range</label>
        <select id="age_range" name="age_range" defaultValue={learner?.age_range ?? ""} className={selectClass}>
          <option value="">Select…</option>
          <option value="under_18">Under 18</option>
          <option value="18_24">18–24</option>
          <option value="25_34">25–34</option>
          <option value="35_44">35–44</option>
          <option value="45_plus">45+</option>
        </select>
      </div>

      <div>
        <label htmlFor="course_id" className="block text-sm font-medium text-gray-700">Course</label>
        <select id="course_id" name="course_id" defaultValue={learner?.course_id ?? ""} className={selectClass}>
          <option value="">None</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        {learner ? "Save Changes" : "Add Learner"}
      </button>
    </form>
  );
}

const selectClass =
  "mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}
