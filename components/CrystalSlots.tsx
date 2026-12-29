import Link from 'next/link';
import { useRouter } from 'next/router';
import Crystal from './Crystal';
import styles from './CrystalSlots.module.css';
import { CRYSTALS, CRYSTALS_ON, useCollected } from '@/lib/crystals';
import { useLang, useT } from '@/lib/i18n';
import { myCoupon } from '@/lib/myCoupon';

/** Three small holes in the header, as in a child's shape box. A full box leads to the gift on the contact page. */
export default function CrystalSlots() {
  const lang = useLang();
  const { crystals: t } = useT();
  const collected = useCollected();
  const onContact = useRouter().pathname.endsWith('/contact');
  if (!CRYSTALS_ON) return null;

  const full = collected.length === CRYSTALS.length;
  const opened = myCoupon.useValue()?.scratched;
  const slots = CRYSTALS.map((name) => (
    <span key={name} data-slot={name} className={styles.slot}>
      <Crystal name={name} hole />
      {collected.includes(name) && <Crystal name={name} small className={styles.crystal} />}
    </span>
  ));
  return (
    <div className={styles.place}>
      {/* lib/crystals.ts sets data-out while the header is off the screen. */}
      <div data-tray data-full={full && !opened} className={styles.tray}>
        {full ? (
          <Link href={`/${lang}/contact#gift`} onClick={(event) => event.currentTarget.parentElement!.removeAttribute('data-out')}>
            {slots}
            <span className={onContact ? 'srOnly' : styles.call}>{t.full}</span>
          </Link>
        ) : (
          <>
            {slots}
            <span className='srOnly' role='status'>
              {collected.length > 0 && t.count.replace('{n}', String(collected.length))}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
