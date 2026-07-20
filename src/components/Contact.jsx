import{
    FaEnvelope,
    FaPhone,
    FaGithub,
    FaMapMarkerAlt,
}from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
function Contact() {
  const form = useRef();
  const sendEmail= (e)=>{
    e.preventDefault();
    emailjs
    .sendForm(
      "service_31wr17v",
      "template_37jen4j",
      form.current,
      {
        publicKey:"HEnJe7Q9w7fO328t7"
      }
    )
    .then(
      ()=>{
        alert("Message sent successfully!");
      },
      (error)=>{
        alert("Failed to send message. Please try again.");
        console.log(error.text);
      }
      );
  };
  return (
    <section id="contact" className="min-h-screen bg-slate-900 text-white px-10 py-20">

      <h1 className="text-5xl font-bold text-cyan-300 text-center mb-6">
        Contact Me
      </h1>

      <p className="text-center text-gray-300 text-lg mb-12">
         I am always open to new opportunities, collaoration, and ways to grow as a developer.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">

        {/* Contact Information */}
        <div className="bg-slate-950 bg-grid p-8 rounded-xl">

          <h2 className="text-3xl font-bold mb-6">
            Let's Talk
          </h2>

          <p className="text-gray-300 mb-8">
          Whether you're reaching out about an opportunity, a collaboration, or simply want to connect, I'd love to hear from you.
          </p>

          <p className="mb-4 flex items-center gap-3">
            <FaEnvelope className="text-cyan-400"></FaEnvelope>
            <a 
            href="mailto:ayeolamayowa8@gmail.com"
            className="text-gray-300 hover:text-cyan-400">
                ayeolamayowa8@gmail.com
            </a>
            </p>
          <p className="mb-4 flex items-center gap-3">
            <FaPhone className="text-cyan-400"></FaPhone>
            <a href="tel:+2349037771267"
            className="text-gray-300 hover:text-cyan-400">
                +2349037771267
            </a>
          </p>
          <p className="mb-4 flex items-center gap-3">
            <FaGithub className="text-cyan-400"></FaGithub>
            <a
            href="https://github.com/Itzgabrael"
            target="_blank"
            rel="noreferrer"
             className="text-gray-300 hover:text-cyan-400">
              GitHub
              </a>
          </p>

          <p className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-cyan-400"></FaMapMarkerAlt>
            <span className="text-gray-300">
              Nigeria
            </span>
          </p>

        </div>

        {/* Contact Form */}
        <form
        ref={form}
        onSubmit={sendEmail}
         className="bg-slate-950 bg-grid p-8 rounded-xl">

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            className="w-full p-4 mb-4 rounded bg-slate-800 text-white outline-none"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            className="w-full p-4 mb-4 rounded bg-slate-800 text-white outline-none"
            required
          />

          <textarea
          name="message"
            placeholder="Your Message"
            rows="5"
            className="w-full p-4 mb-4 rounded bg-slate-800 text-white outline-none"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-cyan-400 text-slate-900 w-full sm:w-auto px-6 py-3 rounded font-bold hover:bg-cyan-300"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;