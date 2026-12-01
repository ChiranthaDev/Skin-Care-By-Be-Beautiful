import type { ReactNode } from "react";
import Wordmark from "@/components/Wordmark";

/** Runs on every page change: three petals of colour slide away to show the page. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <i />
        <i />
        <i>
          <Wordmark className="curtain-word" title="" />
        </i>
      </div>
      <main id="main">{children}</main>
    </>
  );
}
