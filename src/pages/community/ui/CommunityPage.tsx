import { GlitchAction } from "@/shared/ui/glitch-action";
import { InnerPage } from "@/pages/inner";
import { channels } from "../model/channels";
import styles from "./community.module.css";

export function CommunityPage() {
  return (
    <InnerPage>
      <article className={styles.page}>
        <div className={styles.eyebrow}>COMMUNITY</div>
        <h1>
          Where to reach us.
          <br />
          <em>The public channels are not open yet.</em>
        </h1>
        <p className={styles.lede}>
          The forum and the chat will live here once they exist. Until then the
          shortest way to talk to us is a demo request: tell us what you
          automate and we will answer there.
        </p>
        {channels.length > 0 ? (
          <ul className={styles.list}>
            {channels.map((channel) => (
              <li key={channel.id} className={styles.item}>
                <a href={channel.href}>{channel.name}</a>
                <span>{channel.text}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <GlitchAction href="/#request-demo">Request a demo</GlitchAction>
      </article>
    </InnerPage>
  );
}
