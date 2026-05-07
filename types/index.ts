export type Role = "admin" | "trainer" | "learner";

export type Profile = {
  id: string;
  full_name: string;
  role: Role;
  created_at: string;
};

export type Course = {
  id: string;
  title: string;
  description: string | null;
  trainer_id: string | null;
  duration_weeks: number | null;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
};

export type Learner = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  gender: "male" | "female" | "other" | "prefer_not_to_say" | null;
  age_range: "under_18" | "18_24" | "25_34" | "35_44" | "45_plus" | null;
  course_id: string | null;
  archived: boolean;
  created_at: string;
};

export type Attendance = {
  id: string;
  learner_id: string;
  course_id: string;
  date: string;
  present: boolean;
  created_at: string;
};
