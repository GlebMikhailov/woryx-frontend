import { InnerPage } from "@/pages/inner";
import { getMessages } from "@/shared/i18n/messages";
import { stages } from "@/widgets/roadmap/model/roadmap";
import styles from "./docs.module.css";

const capabilities = getMessages("en").capabilities;

export function DocsPage() {
  const shipped = stages.filter((stage) => stage.status === "shipped");

  return (
    <InnerPage>
      <article className={styles.page}>
        <div className={styles.eyebrow}>DOCS</div>
        <h1>
          What the SDK does today.
          <br />
          <em>The reference is not published yet.</em>
        </h1>
        <p className={styles.lede}>
          Install instructions and the API reference are still to come. Until
          they are, this page lists the capabilities that already ship, in the
          same words as the roadmap.
        </p>
        <ul className={styles.list}>
          {shipped.map((stage) => (
            <li key={stage.id} className={styles.item}>
              <span className={styles.title}>{capabilities[stage.id].title}</span>
              <span className={styles.text}>{capabilities[stage.id].text}</span>
            </li>
          ))}
        </ul>
        <p className={styles.more}>
          Everything marked Building or Next lives on the{" "}
          <a href="/#roadmap">roadmap</a>. Want to see the shipped parts on your
          own scenario? <a href="/#request-demo">Request a demo</a>.
        </p>
      </article>
    </InnerPage>
  );
}
