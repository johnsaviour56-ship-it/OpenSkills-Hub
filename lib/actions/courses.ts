"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/supabase/server";

export async function createCourse(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("courses").insert({
    title: formData.get("title") as string,
    description: (formData.get("description") as string) || null,
    trainer_id: (formData.get("trainer_id") as string) || null,
    duration_weeks: formData.get("duration_weeks") ? Number(formData.get("duration_weeks")) : null,
    start_date: (formData.get("start_date") as string) || null,
    end_date: (formData.get("end_date") as string) || null,
  });

  if (error) return { error: error.message };

  revalidatePath("/courses");
  redirect("/courses");
}

export async function updateCourse(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;

  const { error } = await supabase
    .from("courses")
    .update({
      title: formData.get("title") as string,
      description: (formData.get("description") as string) || null,
      trainer_id: (formData.get("trainer_id") as string) || null,
      duration_weeks: formData.get("duration_weeks") ? Number(formData.get("duration_weeks")) : null,
      start_date: (formData.get("start_date") as string) || null,
      end_date: (formData.get("end_date") as string) || null,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/courses");
  redirect("/courses");
}
