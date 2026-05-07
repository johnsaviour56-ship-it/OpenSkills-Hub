"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/supabase/server";

export async function createLearner(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("learners").insert({
    full_name: formData.get("full_name") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || null,
    gender: (formData.get("gender") as string) || null,
    age_range: (formData.get("age_range") as string) || null,
    course_id: (formData.get("course_id") as string) || null,
  });

  if (error) return { error: error.message };

  revalidatePath("/learners");
  redirect("/learners");
}

export async function updateLearner(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;

  const { error } = await supabase
    .from("learners")
    .update({
      full_name: formData.get("full_name") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || null,
      gender: (formData.get("gender") as string) || null,
      age_range: (formData.get("age_range") as string) || null,
      course_id: (formData.get("course_id") as string) || null,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/learners");
  redirect("/learners");
}

export async function archiveLearner(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;

  await supabase.from("learners").update({ archived: true }).eq("id", id);

  revalidatePath("/learners");
  redirect("/learners");
}
