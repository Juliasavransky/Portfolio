import BookingLink from '@/components/BookingLink';
import ContactForm from '@/components/ContactForm';
import GiftBox from '@/components/GiftBox';
import Seo from '@/components/Seo';
import { ProcessQuote } from '@/components/Testimonials';
import { langPaths, langProps, useT } from '@/lib/i18n';
import { PHONE, whatsappUrl } from '@/lib/site';
import styles from '@/styles/contact.module.css';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Contact() {
  const { contact, common } = useT();
  return (
    <div className='page'>
      <Seo page='contact' />
      <h1>
        <span className='topic'>{contact.topic} </span>
        {contact.title}
      </h1>
      <p className='lead'>{contact.lead}</p>
      <GiftBox />
      <div className={styles.ways}>
        <div className={styles.talk}>
          <BookingLink />
          <p className={styles.direct}>
            <a href={whatsappUrl(common.whatsappText)} target='_blank' rel='noopener noreferrer'>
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
      <div className={styles.quote}>
        <ProcessQuote />
      </div>
    </div>
  );
}
