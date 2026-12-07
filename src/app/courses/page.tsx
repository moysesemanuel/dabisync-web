"use client";

import { CourseEnrollmentsPanel } from "@/components/courses/course-enrollments-panel";
import { useI18n } from "@/lib/i18n";

export default function CoursesPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{t("coursesEnrollments")}</h2>
        <p className="text-sm text-muted-foreground">{t("coursesEnrollmentsPageDescription")}</p>
      </div>
      <CourseEnrollmentsPanel />
    </div>
  );
}
