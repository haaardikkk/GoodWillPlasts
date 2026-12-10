import type { ReactNode } from "react";
import { DownloadIcon } from "./icons";

/** The PDF lives in public/, so its web address never changes. */
const CATALOGUE = "/GoodWill-Plast-Catalogue-2026.pdf";

export default function CatalogueLink({ className, children = "Download catalogue" }: { className?: string; children?: ReactNode }) {
  return <a className={className} href={CATALOGUE} download aria-label="Download catalogue (PDF)">{className && <DownloadIcon />}{children}</a>;
}
