import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { startOver } from '@/lib/crystals';
import { useLang, useT } from '@/lib/i18n';

/** For Julia, only in trial versions: the crystal game from the start, with this button or a link that ends in ?crystals=new. */
export default function PlayAgain() {
  return process.env.TRIAL ? <Button /> : null;
}

function Button() {
  const lang = useLang();
  const { crystals: t } = useT();
  const { crystals } = useRouter().query;
  useEffect(() => {
    if (crystals === 'new') startOver(lang);
  }, [crystals, lang]);
  return (
    <button type='button' className='button' onClick={() => startOver(lang)}>
      {t.again}
    </button>
  );
}
