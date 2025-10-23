import ContactForm from "@/components/contactComponents/ContactForm";
import ContactHero from "@/components/contactComponents/ContactHero";
import NewsletterSignup from "@/components/contactComponents/NewsletterSignup";

export default function ContactPage() {
    return (
      <main>
        <ContactHero />
        <ContactForm />
        <NewsletterSignup />
      </main>
    );
  }