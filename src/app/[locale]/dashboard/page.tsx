import { getTranslations } from "next-intl/server";

export default async function DashboardPage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: "dashboard" });

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <div className="mt-4 space-y-2">
        <p>{t("stats.users", { count: 1247 })}</p>
        <p>{t("stats.revenue", { amount: 89240 })}</p>
      </div>
    </main>
  );
}
