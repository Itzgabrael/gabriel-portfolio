import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

function Contact() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const sendEmail = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setFeedback({ type: "", message: "" });

    try {
      await emailjs.sendForm(
        "service_31wr17v",
        "template_37jen4j",
        form.current,
        {
          publicKey: "HEnJe7Q9w7fO328t7",
        }
      );

      form.current.reset();

      setFeedback({
        type: "success",
        message: "Your message has been sent successfully. Thank you for reaching out!",
      });
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setFeedback({
        type: "error",
        message: "We couldn't send your message. Please try again or contact me directly by email.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-900 px-6 py-20 text-white sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            Get In Touch / 006
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            I'm open to opportunities, collaboration, and connecting with
            people who are passionate about building useful software.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="rounded-2xl border border-cyan-400/15 bg-slate-950/70 p-6 sm:p-8">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Let's Talk
            </h3>

            <p className="mt-4 mb-8 leading-7 text-slate-400">
              Whether you're reaching out about an opportunity, a
              collaboration, or simply want to connect, I'd love to hear
              from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FaEnvelope
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xl text-cyan-400"
                />
                <div className="min-w-0">
                  <p className="text-sm text-slate-500">Email</p>
                  <a
                    href="mailto:ayeolamayowa8@gmail.com"
                    className="break-all text-slate-200 transition-colors hover:text-cyan-400"
                  >
                    ayeolamayowa8@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaPhone
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xl text-cyan-400"
                />
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <a
                    href="tel:+2349037771267"
                    className="text-slate-200 transition-colors hover:text-cyan-400"
                  >
                    +2349037771267
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaGithub
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xl text-cyan-400"
                />
                <div>
                  <p className="text-sm text-slate-500">GitHub</p>
                  <a
                    href="https://github.com/Itzgabrael"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 transition-colors hover:text-cyan-400"
                  >
                    View my GitHub profile
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-xl text-cyan-400"
                />
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="text-slate-200">Nigeria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-6 sm:p-8"
          >
            <h3 className="text-2xl font-bold">
              Send a Message
            </h3>

            <p className="mt-2 mb-6 text-sm leading-6 text-slate-400">
              Fill in the form below and I'll get back to you.
            </p>

            <div className="mb-5">
              <label
                htmlFor="user_name"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Your Name
              </label>

              <input
                id="user_name"
                type="text"
                name="user_name"
                autoComplete="name"
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
                required
                disabled={isSending}
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="user_email"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Your Email
              </label>

              <input
                id="user_email"
                type="email"
                name="user_email"
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
                required
                disabled={isSending}
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:border-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
                required
                disabled={isSending}
              />
            </div>

            {/* Submission Feedback */}
            <div aria-live="polite" aria-atomic="true">
              {feedback.message && (
                <output
                  role={feedback.type === "error" ? "alert" : undefined}
                  className={`mb-5 rounded-lg border p-4 text-sm leading-6 ${
                    feedback.type === "success"
                      ? "border-green-500/30 bg-green-500/10 text-green-300"
                      : "border-red-500/30 bg-red-500/10 text-red-300"
                  }`}
                >
                  {feedback.message}
                </output>
              )}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full items-center justify-center rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto motion-reduce:transition-none"
            >
              {isSending ? "Sending Message..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;