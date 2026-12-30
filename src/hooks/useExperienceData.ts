import { useCallback, useEffect, useState } from "react";
import { experiences as fallbackExperiences, type ExperienceItem } from "@/data/portfolio";
import { supabase } from "@/lib/supabase";

type DbExperienceRow = {
  id: string;
  kind: "Internship" | "Leadership";
  organization: string;
  role: string;
  period: string;
  badge: string | null;
  summary: string;
  offer_letter_url: string | null;
  certificate_url: string | null;
  verification_url: string | null;
  sort_order: number;
};

export function useExperienceData() {
  const [items, setItems] = useState<ExperienceItem[]>(fallbackExperiences);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<"local" | "supabase">("local");

  const refresh = useCallback(async () => {
    if (!supabase) {
      setItems(fallbackExperiences);
      setSource("local");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("experience_items")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        setItems(
          (data as DbExperienceRow[]).map((row) => ({
            id: row.id,
            kind: row.kind,
            organization: row.organization,
            role: row.role,
            period: row.period,
            badge: row.badge ?? undefined,
            summary: row.summary,
            offerLetterUrl: row.offer_letter_url ?? undefined,
            certificateUrl: row.certificate_url ?? undefined,
            verificationUrl: row.verification_url ?? undefined,
          })),
        );
        setSource("supabase");
      } else {
        setItems(fallbackExperiences);
        setSource("local");
      }
    } catch {
      setItems(fallbackExperiences);
      setSource("local");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { items, loading, source, refresh };
}
