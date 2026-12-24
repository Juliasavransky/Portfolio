import BookingLink from '@/components/BookingLink';
import ContactForm from '@/components/ContactForm';
import Seo from '@/components/Seo';
import { langPaths, langProps, useT } from '@/lib/i18n';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Contact() {
  const { contact } = useT();
  return (
    <div className='page'>
      <Seo page='contact' />
      <h1>{contact.title}</h1>
      <p className='lead'>{contact.lead}</p>
      <BookingLink />
      <ContactForm />
    </div>
  );
}
