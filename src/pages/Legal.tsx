import { Link } from 'react-router';
import { PageHeader } from '../components/PageHeader';
import { useSeo } from '../hooks/useSeo';
import '../styles/legal.css';

const pages = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How VANWERX handles personal information.',
    body: (
      <>
        <p>
          This website is a product catalogue. It has no customer accounts, basket or checkout, and it does not
          take payments. Purchases are made through Etsy, and are covered by Etsy’s own privacy policy.
        </p>
        <p>
          If you contact us using the form on our <Link to="/contact">Contact</Link> page, we use the details you
          give us only to reply to your enquiry.
        </p>
      </>
    ),
  },
  terms: {
    title: 'Terms & Conditions',
    description: 'Terms for using the VANWERX website.',
    body: (
      <>
        <p>
          This website shows the VANWERX range for information. All orders are placed through Etsy, and the terms,
          delivery and returns details on each Etsy listing apply to your purchase.
        </p>
        <p>
          Product photographs are for illustration. Check each listing for exact fitment details before ordering,
          and <Link to="/contact">contact us</Link> if you are unsure whether a part suits your Transporter.
        </p>
      </>
    ),
  },
} as const;

export default function Legal({ page }: { page: keyof typeof pages }) {
  const { title, description, body } = pages[page];
  useSeo({ title, description });

  return (
    <>
      <PageHeader title={title} />
      <section className="section">
        <div className="container legal">
          {body}
          <p className="legal__note">
            Full policy wording is being finalised. If you have a question in the meantime, please{' '}
            <Link to="/contact">get in touch</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
