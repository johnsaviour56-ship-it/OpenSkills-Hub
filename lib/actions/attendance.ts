"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/supabase/server";

export async function saveAttendance(formData: FormData) {
  const supabase = await createClient();
  const course_id = formData.get("course_id") as string;
  const date = formData.get("date") as string;
  const learnerIds = (formData.get("learner_ids") as string).split(",").filter(Boolean);

  const records = learnerIds.map((learner_id) => ({
    learner_id,
    course_id,
    date,
    present: formData.get(`present_${learner_id}`) === "on",
  }));

  // Upsert attendance records
  await supabase
    .from("attendance")
    .upsert(records, { onConflict: "learner_id,course_id,date" });

  revalidatePath("/attendance");
}
