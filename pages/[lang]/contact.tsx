import BookingLink from '@/components/BookingLink';
import ContactForm from '@/components/ContactForm';
import Seo from '@/components/Seo';
import { langPaths, langProps, useT } from '@/lib/i18n';
import { PHONE, WHATSAPP_URL } from '@/lib/site';
import styles from '@/styles/contact.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Contact() {
  const { contact, common } = useT();
  return (
    <div className='page'>
      <Seo page='contact' />
      <h1>{contact.title}</h1>
      <p className='lead'>{contact.lead}</p>
      <div className={styles.ways}>
        <div className={styles.talk}>
          <BookingLink />
          <p className={styles.direct}>
            <a href={WHATSAPP_URL} target='_blank' rel='noopener noreferrer'>
              {common.whatsapp}
              <span className='srOnly'> {common.newTab}</span>
            </a>
            <a href={PHONE.url} dir='ltr'>
              {PHONE.label}
            </a>
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
