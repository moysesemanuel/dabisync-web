"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookOpenCheck, GraduationCap, Network, RefreshCw, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api, getErrorMessage } from "@/lib/api/client";
import type { CourseEnrollment } from "@/lib/api/types";
import { useI18n } from "@/lib/i18n";

function formatDate(value: string | null | undefined, language: "en" | "pt", fallback: string) {
  if (!value) return fallback;
  return new Intl.DateTimeFormat(language === "pt" ? "pt-BR" : "en", { dateStyle: "medium", timeStyle: "short" }).format(
    new Date(value),
  );
}

function getEnrollmentError(enrollment: CourseEnrollment) {
  return enrollment.lastError ?? enrollment.metadata?.lastError?.toString() ?? null;
}

export function CourseEnrollmentsPanel() {
  const { language, t } = useI18n();
  const queryClient = useQueryClient();
  const [platformId, setPlatformId] = useState("");
  const [identityId, setIdentityId] = useState("");
  const [platformCourseId, setPlatformCourseId] = useState("");
  const [role, setRole] = useState("STUDENT");

  const identities = useQuery({ queryKey: ["identities"], queryFn: api.listIdentities });
  const platforms = useQuery({ queryKey: ["platforms"], queryFn: api.listPlatforms });
  const courses = useQuery({
    queryKey: ["platform-courses", platformId],
    queryFn: () => api.listPlatformCourses(platformId || undefined),
  });
  const enrollments = useQuery({
    queryKey: ["course-enrollments", identityId],
    queryFn: () => api.listCourseEnrollments(identityId || undefined),
  });

  const selectedPlatform = useMemo(
    () => platforms.data?.find((platform) => platform.id === platformId),
    [platforms.data, platformId],
  );

  const activeCourses = useMemo(() => courses.data?.filter((course) => course.isActive !== false) ?? [], [courses.data]);

  const invalidateCourseData = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["platform-courses"] }),
      queryClient.invalidateQueries({ queryKey: ["course-enrollments"] }),
      queryClient.invalidateQueries({ queryKey: ["sync-statuses"] }),
      queryClient.invalidateQueries({ queryKey: ["integration-logs"] }),
      queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] }),
    ]);
  };

  const syncCourses = useMutation({
    mutationFn: api.syncPlatformCourses,
    onSuccess: invalidateCourseData,
  });

  const createEnrollment = useMutation({
    mutationFn: () => api.createCourseEnrollment({ identityId, platformCourseId, role }),
    onSuccess: async () => {
      setPlatformCourseId("");
      await invalidateCourseData();
    },
  });

  const syncEnrollment = useMutation({
    mutationFn: api.syncCourseEnrollment,
    onSuccess: invalidateCourseData,
  });

  const reprocessEnrollment = useMutation({
    mutationFn: api.reprocessCourseEnrollment,
    onSuccess: invalidateCourseData,
  });

  if (identities.isLoading || platforms.isLoading || courses.isLoading || enrollments.isLoading) {
    return <LoadingState label={t("loadingCoursesEnrollments")} />;
  }

  if (identities.isError || platforms.isError || courses.isError || enrollments.isError) {
    const error = identities.error ?? platforms.error ?? courses.error ?? enrollments.error;
    return (
      <ErrorState
        message={t("couldNotLoadCoursesEnrollments")}
        detail={getErrorMessage(error)}
        onRetry={() => {
          void identities.refetch();
          void platforms.refetch();
          void courses.refetch();
          void enrollments.refetch();
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="border-emerald-100 bg-emerald-50/70 shadow-sm">
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-emerald-950">{t("platformCourses")}</CardTitle>
            <BookOpenCheck className="h-4 w-4 text-emerald-700" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-emerald-950">{courses.data?.length ?? 0}</p>
          </CardContent>
        </Card>
        <Card className="border-yellow-100 bg-yellow-50/80 shadow-sm">
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-950">{t("courseEnrollments")}</CardTitle>
            <GraduationCap className="h-4 w-4 text-yellow-700" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-yellow-950">{enrollments.data?.length ?? 0}</p>
          </CardContent>
        </Card>
        <Card className="border-cyan-100 bg-cyan-50/75 shadow-sm">
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-cyan-950">{t("platform")}</CardTitle>
            <Network className="h-4 w-4 text-cyan-700" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-cyan-950">{platforms.data?.filter((platform) => platform.status !== "INACTIVE").length ?? 0}</p>
          </CardContent>
        </Card>
      </section>

      <Card className="overflow-hidden border-white/80 bg-white/90 shadow-sm">
        <CardHeader className="border-b bg-[linear-gradient(135deg,hsl(170_78%_27%/.10),hsl(43_95%_72%/.18))]">
          <CardTitle className="text-lg">{t("courseEnrollmentActions")}</CardTitle>
          <CardDescription>{t("courseEnrollmentActionsDescription")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5 pt-5">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-2 rounded-md border bg-white/80 p-3">
              <label htmlFor="platform" className="text-sm font-medium">
                {t("platform")}
              </label>
              <select
                id="platform"
                value={platformId}
                onChange={(event) => {
                  setPlatformId(event.target.value);
                  setPlatformCourseId("");
                }}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">{t("allPlatforms")}</option>
                {platforms.data?.map((platform) => (
                  <option key={platform.id} value={platform.id}>
                    {platform.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2 rounded-md border bg-white/80 p-3">
              <label htmlFor="identity" className="text-sm font-medium">
                {t("identity")}
              </label>
              <select
                id="identity"
                value={identityId}
                onChange={(event) => setIdentityId(event.target.value)}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">{t("allIdentities")}</option>
                {identities.data?.map((identity) => (
                  <option key={identity.id} value={identity.id}>
                    {identity.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end rounded-md border border-dashed bg-white/70 p-3">
              <Button
                className="w-full"
                type="button"
                variant="secondary"
                disabled={!platformId || syncCourses.isPending}
                onClick={() => platformId && syncCourses.mutate(platformId)}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                {syncCourses.isPending ? t("syncing") : t("syncSandboxCourses")}
              </Button>
            </div>
          </div>

          <div className="grid gap-4 rounded-md border bg-secondary/70 p-3 lg:grid-cols-[minmax(0,1fr)_160px_auto] lg:items-end">
            <div className="space-y-2">
              <label htmlFor="course" className="text-sm font-medium">
                {t("course")}
              </label>
              <select
                id="course"
                value={platformCourseId}
                onChange={(event) => setPlatformCourseId(event.target.value)}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">{t("selectCourse")}</option>
                {activeCourses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {[course.shortName, course.fullName].filter(Boolean).join(" - ")}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="role" className="text-sm font-medium">
                {t("role")}
              </label>
              <select
                id="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="STUDENT">STUDENT</option>
                <option value="TEACHER">TEACHER</option>
              </select>
            </div>
            <Button
              type="button"
              disabled={!identityId || !platformCourseId || createEnrollment.isPending}
              onClick={() => createEnrollment.mutate()}
            >
              {createEnrollment.isPending ? t("creating") : t("createEnrollment")}
            </Button>
          </div>

          {selectedPlatform ? (
            <p className="text-sm text-muted-foreground">
              {t("selectedPlatform")}: {selectedPlatform.name}
            </p>
          ) : null}
          {createEnrollment.isError ? (
            <p className="text-sm text-red-700">{getErrorMessage(createEnrollment.error)}</p>
          ) : null}
          {syncCourses.isError ? <p className="text-sm text-red-700">{getErrorMessage(syncCourses.error)}</p> : null}
        </CardContent>
      </Card>

      <section className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
          <h3 className="text-lg font-semibold">{t("platformCourses")}</h3>
          <p className="text-sm text-muted-foreground">{t("platformCoursesDescription")}</p>
          </div>
          <p className="rounded-md bg-white/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">{courses.data?.length ?? 0}</p>
        </div>
        {!courses.data?.length ? (
          <EmptyState title={t("noCourses")} message={t("noCoursesMessage")} />
        ) : (
          <div className="overflow-hidden rounded-lg border border-white/80 bg-white/90 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-sm">
                <thead className="border-b bg-secondary/80 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">{t("platform")}</th>
                    <th className="px-4 py-3 font-medium">{t("shortName")}</th>
                    <th className="px-4 py-3 font-medium">{t("course")}</th>
                    <th className="px-4 py-3 font-medium">{t("externalCourseId")}</th>
                    <th className="px-4 py-3 font-medium">{t("school")}</th>
                    <th className="px-4 py-3 font-medium">{t("schoolClass")}</th>
                    <th className="px-4 py-3 font-medium">{t("status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.data.map((course) => (
                    <tr key={course.id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                      <td className="px-4 py-3 font-medium">{course.integration?.name ?? course.integrationId}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.shortName ?? t("notSet")}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.fullName}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.externalCourseId}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.school ?? t("notSet")}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.schoolClass ?? t("notSet")}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={course.isActive === false ? "DELETED" : "ACTIVE"} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
          <h3 className="text-lg font-semibold">{t("courseEnrollments")}</h3>
          <p className="text-sm text-muted-foreground">{t("courseEnrollmentsDescription")}</p>
          </div>
          <p className="rounded-md bg-white/80 px-3 py-1 text-sm font-medium text-primary shadow-sm">{enrollments.data?.length ?? 0}</p>
        </div>
        {!enrollments.data?.length ? (
          <EmptyState title={t("noEnrollments")} message={t("noEnrollmentsMessage")} />
        ) : (
          <div className="overflow-hidden rounded-lg border border-white/80 bg-white/90 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-left text-sm">
                <thead className="border-b bg-secondary/80 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">{t("identity")}</th>
                    <th className="px-4 py-3 font-medium">{t("platform")}</th>
                    <th className="px-4 py-3 font-medium">{t("course")}</th>
                    <th className="px-4 py-3 font-medium">{t("role")}</th>
                    <th className="px-4 py-3 font-medium">{t("status")}</th>
                    <th className="px-4 py-3 font-medium">{t("lastSynced")}</th>
                    <th className="px-4 py-3 font-medium">{t("error")}</th>
                    <th className="px-4 py-3 text-right font-medium">{t("actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.data.map((enrollment) => (
                    <tr key={enrollment.id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                      <td className="px-4 py-3 font-medium">{enrollment.customer?.name ?? enrollment.customerId}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {enrollment.integration?.name ?? enrollment.integrationId}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {enrollment.platformCourse?.shortName
                          ? `${enrollment.platformCourse.shortName} - ${enrollment.platformCourse.fullName}`
                          : enrollment.platformCourse?.fullName ?? enrollment.platformCourseId}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{enrollment.role}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={enrollment.status} />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {formatDate(enrollment.lastSyncedAt, language, t("never"))}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{getEnrollmentError(enrollment) ?? t("none")}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={syncEnrollment.isPending}
                            onClick={() => syncEnrollment.mutate(enrollment.id)}
                          >
                            <RefreshCw className="mr-2 h-4 w-4" />
                            {t("syncEnrollment")}
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            disabled={reprocessEnrollment.isPending}
                            onClick={() => reprocessEnrollment.mutate(enrollment.id)}
                          >
                            <RotateCcw className="mr-2 h-4 w-4" />
                            {t("reprocessEnrollment")}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
