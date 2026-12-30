import type { Contribution } from "@/content/types";
import { EntryHeading } from "./EntryHeading";
import { Section } from "./Section";
import styles from "./OpenSource.module.css";

export function OpenSource({ items }: { items: Contribution[] }) {
  return (
    <Section id="open-source" title="Open Source Contributions">
      {items.map((item) => (
        <article key={`${item.repo}#${item.pr}`} className={styles.item}>
          <EntryHeading
            title={
              <>
                {item.project}{" "}
                <a href={`https://github.com/${item.repo}/pull/${item.pr}`}>PR #{item.pr}</a>
              </>
            }
            period={`Merged ${item.merged}`}
          />
          <p className={styles.description}>{item.description}</p>
        </article>
      ))}
    </Section>
  );
}
