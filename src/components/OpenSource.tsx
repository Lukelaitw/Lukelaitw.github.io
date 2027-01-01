import { Fragment } from "react";
import type { Contribution } from "@/content/types";
import { EntryHeading } from "./EntryHeading";
import { Section } from "./Section";
import styles from "./OpenSource.module.css";

const date = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function mergePeriod(prs: Contribution["prs"]) {
  const dates = prs.map((pr) => Date.parse(pr.merged));
  return date.formatRange(Math.min(...dates), Math.max(...dates));
}

export function OpenSource({ items }: { items: Contribution[] }) {
  return (
    <Section id="open-source" title="Open Source Contributions">
      {items.map((item) => (
        <article key={item.repo} className={styles.item}>
          <EntryHeading
            title={
              <>
                {item.project}
                {item.prs.map(({ number, merged }) => (
                  <Fragment key={number}>
                    {" "}
                    <a
                      href={`https://github.com/${item.repo}/pull/${number}`}
                      title={`Merged ${date.format(Date.parse(merged))}`}
                      aria-label={`${item.project} PR #${number}`}
                    >
                      {item.prs.length === 1 && "PR "}#{number}
                    </a>
                  </Fragment>
                ))}
              </>
            }
            period={`Merged ${mergePeriod(item.prs)}`}
          />
          <p className={styles.description}>{item.description}</p>
        </article>
      ))}
    </Section>
  );
}
