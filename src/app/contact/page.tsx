"use client";

import { ContentItem, getContent } from "@/types/content";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import { useState, useRef, useEffect } from "react";
import { Mail, Phone, Instagram, Clock } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const nameRef = useRef<HTMLInputElement>(null);

  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch("/api/admin/content");
        const data = await res.json();
        if (res.ok) {
          setContent(
            data.content.filter(
              (item: ContentItem) => item.page === "Contact",
            ) || [],
          );
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError("Ngarkimi i përmbajtjes dështoi");
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    if (!name) newErrors.name = "Ju lutemi plotësoni këtë fushë.";
    if (!email) newErrors.email = "Ju lutemi plotësoni këtë fushë.";
    if (!message) newErrors.message = "Ju lutemi plotësoni këtë fushë.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        throw new Error("Dërgimi i mesazhit dështoi");
      }

      window.location.href = "/contact/confirmation";
    } catch (error) {
      console.error("Error sending message:", error);
      setErrors({ form: "Dërgimi i mesazhit dështoi. Ju lutemi provoni përsëri." });
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#fafafa] ">
        <p className="text-gray-500 ">Duke ngarkuar përmbajtjen…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#fafafa] ">
        <p className="text-red-500">Gabim: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#fafafa]  pt-32 pb-20">
      {/* Page Header */}
      <section className="relative py-20 mb-20 bg-white  border-b border-gray-100  overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gray-50 via-white to-white    opacity-60" />
        <ScrollReveal className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-gray-400 font-medium mb-4 block">
            {getContent(content, "Header", "Subtitle", "text", "Na kontaktoni")}
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-6 font-serif text-gray-900 ">
            {getContent(content, "Header", "Title", "text", "Lidhuni me ne")}
          </h1>
          <p className="text-gray-500  font-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {getContent(
              content,
              "Header",
              "Description",
              "text",
              "Do të donim të dëgjonim nga ju. Pyetje rreth parfumeve tona? Reagime për përvojën tuaj? Jemi këtu për t'ju ndihmuar.",
            )}
          </p>
        </ScrollReveal>
      </section>

      {/* Contact Content */}
      <section>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Form */}
            <ScrollReveal className="bg-white  p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 ">
              <div>
                <h2 className="text-3xl font-light tracking-tight mb-2 font-serif">
                  {getContent(
                    content,
                    "Contact Form",
                    "Title",
                    "text",
                    "Dërgoni një mesazh",
                  )}
                </h2>
                <p className="text-gray-500 font-light mb-10">
                  {getContent(
                    content,
                    "Contact Form",
                    "Description",
                    "text",
                    "Zakonisht përgjigjemi brenda 24 orëve.",
                  )}
                </p>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name */}
                  <div className="group">
                    <label className="block text-xs font-medium tracking-widest uppercase text-gray-500  mb-2 group-focus-within:text-black  transition-colors">
                      Emri i plotë
                    </label>
                    <input
                      ref={nameRef}
                      type="text"
                      name="name"
                      className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:border-black transition-all duration-300 focus:bg-white outline-none ${
                        errors.name
                          ? "bg-red-50 border-red-300"
                          : "hover:bg-gray-100"
                      }`}
                      placeholder="p.sh. Arta Krasniqi"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-2 font-light">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="group">
                    <label className="block text-xs font-medium tracking-widest uppercase text-gray-500  mb-2 group-focus-within:text-black  transition-colors">
                      Adresa e emailit
                    </label>
                    <input
                      type="email"
                      name="email"
                      className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:border-black transition-all duration-300 focus:bg-white outline-none ${
                        errors.email
                          ? "bg-red-50 border-red-300"
                          : "hover:bg-gray-100"
                      }`}
                      placeholder="p.sh. arta@shembull.com"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1 font-light">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="group">
                    <label className="block text-xs font-medium tracking-widest uppercase text-gray-500  mb-2 group-focus-within:text-black  transition-colors">
                      Mesazhi
                    </label>
                    <textarea
                      name="message"
                      rows={6}
                      className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:border-black transition-all duration-300 focus:bg-white outline-none resize-none ${
                        errors.message
                          ? "bg-red-50 border-red-300"
                          : "hover:bg-gray-100"
                      }`}
                      placeholder="Si mund t'ju ndihmojmë?"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-2 font-light">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    variant="primary"
                    className="w-full py-4 text-sm tracking-widest uppercase"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Duke dërguar..." : "Dërgo mesazhin"}
                  </Button>
                </form>
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={100} className="space-y-12 lg:pt-12">
              <div>
                <h2 className="text-3xl font-light tracking-tight mb-8 font-serif">
                  {getContent(
                    content,
                    "Contact Info",
                    "Title",
                    "text",
                    "Lidhuni me ne",
                  )}
                </h2>

                <div className="grid gap-8">
                  {/* Email */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-white  hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-gray-100  group">
                    <div className="p-3 bg-gray-100  rounded-full group-hover:bg-black group-hover:text-white   transition-colors duration-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-1">
                        {getContent(
                          content,
                          "Contact Info",
                          "Email Label",
                          "text",
                          "Email",                        )}
                      </p>
                      <a
                        href={`mailto:${getContent(content, "Contact Info", "Email Address", "text", "hello@16scents.com")}`}
                        className="text-lg font-light text-gray-900  hover:text-gray-600  transition-colors"
                      >
                        {getContent(
                          content,
                          "Contact Info",
                          "Email Address",
                          "text",
                          "hello@16scents.com",
                        )}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-white  hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-gray-100  group">
                    <div className="p-3 bg-gray-100  rounded-full group-hover:bg-black group-hover:text-white   transition-colors duration-300">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-1">
                        {getContent(
                          content,
                          "Contact Info",
                          "Phone Label",
                          "text",
                          "Telefon",
                        )}
                      </p>
                      <a
                        href={`tel:${getContent(content, "Contact Info", "Phone Number", "text", "+923105018825")}`}
                        className="text-lg font-light text-gray-900  hover:text-gray-600  transition-colors"
                      >
                        {getContent(
                          content,
                          "Contact Info",
                          "Phone Number",
                          "text",
                          "+92 310 5018825",
                        )}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-white  hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-gray-100  group">
                    <div className="p-3 bg-gray-100  rounded-full group-hover:bg-black group-hover:text-white   transition-colors duration-300">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-gray-400 mb-1">
                        {getContent(
                          content,
                          "Contact Info",
                          "Hours Label",
                          "text",
                          "Orari",
                        )}
                      </p>
                      <div className="space-y-1 text-gray-600  font-light">
                        <p>
                          {getContent(
                            content,
                            "Contact Info",
                            "Hours Mon-Fri",
                            "text",
                            "Hën - Pre: 9:00 - 18:00",
                          )}
                        </p>
                        <p>
                          {getContent(
                            content,
                            "Contact Info",
                            "Hours Sat-Sun",
                            "text",
                            "Sht - Die: 10:00 - 16:00",
                          )}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {getContent(
                            content,
                            "Contact Info",
                            "Hours Timezone",
                            "text",
                            "(CET)",
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-white  hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-gray-100  group">
                    <div className="p-3 bg-gray-100  rounded-full group-hover:bg-black group-hover:text-white   transition-colors duration-300">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-gray-400  mb-3">
                        {getContent(
                          content,
                          "Contact Info",
                          "Social Label",
                          "text",
                          "Rrjetet sociale",
                        )}
                      </p>
                      <div className="flex gap-6">
                        <a
                          href={getContent(
                            content,
                            "Contact Info",
                            "Instagram Link",
                            "text",
                            "#instagram",
                          )}
                          className="text-base font-light text-gray-900  hover:underline underline-offset-4 decoration-gray-300  transition-all"
                        >
                          {getContent(
                            content,
                            "Contact Info",
                            "Instagram Text",
                            "text",
                            "Instagram",
                          )}
                        </a>
                        <a
                          href={getContent(
                            content,
                            "Contact Info",
                            "Twitter Link",
                            "text",
                            "#twitter",
                          )}
                          className="text-base font-light text-gray-900  hover:underline underline-offset-4 decoration-gray-300  transition-all"
                        >
                          {getContent(
                            content,
                            "Contact Info",
                            "Twitter Text",
                            "text",
                            "Twitter",
                          )}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* White space */}
      <div className="h-12" />
    </div>
  );
}
