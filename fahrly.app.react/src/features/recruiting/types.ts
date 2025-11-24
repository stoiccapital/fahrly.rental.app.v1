export type JobStatus = "Offen" | "Geschlossen";

export type HiringStage =
  | "Eingang"
  | "Screening"
  | "Interview"
  | "Angebot"
  | "Eingestellt"
  | "Abgelehnt";

export type CandidateSource =
  | "Indeed"
  | "Facebook"
  | "Website"
  | "Referral"
  | "Sonstiges";

export type JobPosition = {
  id: string;
  title: string;             // e.g. "Fahrer"
  location?: string;         // e.g. "München"
  status: JobStatus;
  description?: string;
  contractType?: "Vollzeit" | "Teilzeit" | "Minijob" | "Freelance";
  salaryRange?: string;      // e.g. "18–22 €/h"
  createdAt: string;
};

export type Candidate = {
  id: string;
  jobId: string;
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
  stage: HiringStage;
  appliedAt: string;         // YYYY-MM-DD
  expectedSalary?: string;   // e.g. "20 €/h"
  source?: CandidateSource;
  notes?: string;
  attachments?: { id: string; name: string; url?: string }[]; // placeholder
  interviewAt?: string;      // optional scheduled date
};

