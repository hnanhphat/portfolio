"use client";

import { useLang } from "./LangProvider";

export default function SkipLink() {
  const { c } = useLang();
  return (
    <a href="#main" className="skip">
      {c.ui.skip}
    </a>
  );
}
