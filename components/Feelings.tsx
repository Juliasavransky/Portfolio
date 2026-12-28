import styles from './Feelings.module.css';
import { useT } from '@/lib/i18n';

/** The place of a feeling in the list, or the answer "not sure yet". */
export type Choice = number | 'unsure';

/** One question with bubbles for answers. A feeling opens the site that was built around it. */
export default function Feelings({ choice, onChoose }: { choice: Choice | null; onChoose: (choice: Choice) => void }) {
  const { feelings: t } = useT();
  const answers: [Choice, string][] = [...t.options.map(({ word }, i): [Choice, string] => [i, word]), ['unsure', t.unsure]];
  return (
    <section className={styles.section} aria-labelledby='feelings'>
      <h2 id='feelings' className={styles.title}>
        {t.title.map((line) => (
          <span key={line}>{line} </span>
        ))}
      </h2>
      <p className={styles.text}>{t.text}</p>
      <p id='feelings-ask' className={styles.ask}>
        {t.ask}
      </p>
      <div role='group' aria-labelledby='feelings-ask' className={styles.bubbles}>
        {answers.map(([value, word]) => (
          <button key={value} type='button' className={styles.bubble} aria-pressed={choice === value} onClick={() => onChoose(value)}>
            {word}
          </button>
        ))}
      </div>
      <p role='status' className={styles.reply}>
        {choice === 'unsure' && t.unsureReply}
      </p>
    </section>
  );
}
