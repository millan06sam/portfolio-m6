import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-section">
      <div className="flex flex-col gap-8 bg-linear-to-br from-blueprint to-blueprint-deep p-8 text-paper md:flex-row md:justify-between md:p-12 dark:from-paper dark:to-paper-shade dark:text-blueprint">
        <div className="max-w-xl">
          <p className="font-display text-sm text-marker-light dark:text-marker">
            CONTACT
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mt-4 leading-relaxed">
            Looking for internships and side projects. Send me a message, or find me on{" "}
            <a
              href="https://github.com/millan06sam"
              className="underline hover:text-marker-light focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker-light dark:hover:text-marker dark:focus-visible:ring-marker"
            >
              GitHub
            </a>
            .
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}