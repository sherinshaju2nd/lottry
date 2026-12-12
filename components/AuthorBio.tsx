"use client";

import Link from "@/components/i18n/LocaleLink";
import { CONTACT_EMAIL, FOUNDER } from "@/lib/siteAuthor";
import { useLocale, useT } from "@/lib/i18n/client";
import { formatIsoDate } from "@/lib/i18n/format";

/** "blog" namespace key of the box label. */
export type AuthorBioLabel = "writtenBy" | "reviewedBy";

interface AuthorBioProps {
  /** "writtenBy" for the founder's own guides, "reviewedBy" for posts by other contributors. */
  label?: AuthorBioLabel;
  /** Last-reviewed date shown under the bio (ISO yyyy-mm-dd or timestamp), if known. */
  reviewedDate?: string;
}

/** Author / editor bio box shown at the end of every blog and news post (needs the "blog" namespace). */
const AuthorBio = ({ label = "writtenBy", reviewedDate }: AuthorBioProps) => {
  const t = useT("blog");
  const locale = useLocale();
  const labelText = t(label);
  const reviewed = reviewedDate ? formatIsoDate(locale, reviewedDate) : undefined;

  return (
    <aside
      aria-label={`${labelText} ${FOUNDER.name}`}
      className="mx-auto my-8 flex max-w-3xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 break-words sm:flex-row sm:p-6"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small static avatar */}
      <img
        src={FOUNDER.avatar}
        alt={t("authorPhotoAlt", { name: FOUNDER.name })}
        width={80}
        height={80}
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-full border border-slate-200 object-cover"
      />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{labelText}</p>
        <p className="text-lg font-extrabold text-slate-900">
          <Link href="/about#founder" className="hover:underline">
            {FOUNDER.name}
          </Link>
        </p>
        <p className="mb-2 text-sm font-semibold text-sky-800">
          {t("founderRole")} · {t("founderExpertise")} · {t("founderLocation")}
        </p>
        <p className="mb-2 text-sm leading-relaxed text-slate-700">{t("founderBio")}</p>
        <p className="text-xs leading-relaxed text-slate-500">
          {reviewed ? `${t("lastReviewed", { date: reviewed })} ` : ""}
          {t("spottedError")}{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("correctionSubject"))}`}
            className="font-semibold text-sky-800 underline"
          >
            {t("emailCorrection")}
          </a>{" "}
          · <Link href="/about#corrections" className="font-semibold text-sky-800 underline">{t("correctionsPolicy")}</Link>
        </p>
      </div>
    </aside>
  );
};

export default AuthorBio;
