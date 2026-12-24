import BookingCalendar from '@/components/BookingCalendar';
import ContactForm from '@/components/ContactForm';
import Seo from '@/components/Seo';
import { langPaths, langProps, useT } from '@/lib/i18n';
import { BOOKING_URL } from '@/lib/site';

export const getStaticPaths = langPaths;
export const getStaticProps = langProps;

export default function Contact() {
  const { contact, booking } = useT();
  return (
    <div className='page'>
      <Seo page='contact' />
      <h1>{contact.title}</h1>
      <p className='lead'>{contact.lead}</p>
      {BOOKING_URL && (
        <p className='booking'>
          <a href='#booking' className='button'>
            {booking.cta}
          </a>
        </p>
      )}
      <ContactForm />
      <BookingCalendar />
    </div>
  );
}
