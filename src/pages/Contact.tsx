import { motion } from "framer-motion";
import { ArrowRight, Loader2, Mail, Phone } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please provide all required transmission data.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulating a network request for the UI
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success(
        "Transfer Successful. I will respond to your vector shortly.",
      );
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      toast.error("Transfer Failed. The server rejected the incoming packet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-20 relative">
      {/* Removed background glow */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Column - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-foreground mb-6 leading-[0.85]">
            Let's <br />
            <span className="text-muted-foreground">Connect.</span>
          </h2>
          <p className="text-xl text-muted-foreground font-light mb-12 max-w-md leading-relaxed">
            I'm currently optimizing algorithms and pushing pixels. Available
            for new opportunities starting immediately.
          </p>

          <div className="space-y-8">
            <a
              href="mailto:ruthrasivaguru5@gmail.com"
              className="group flex items-center gap-6 w-fit"
            >
              <div className="w-16 h-16 rounded-full border border-border bg-card flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                <Mail className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-[0.2em] mb-1">
                  Email Protocol
                </p>
                <p className="text-xl text-foreground font-medium transition-colors">
                  ruthrasivaguru5@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:6374351239"
              className="group flex items-center gap-6 w-fit"
            >
              <div className="w-16 h-16 rounded-full border border-border bg-card flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                <Phone className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-[0.2em] mb-1">
                  Voice Comm
                </p>
                <p className="text-xl text-foreground font-medium transition-colors">
                  +91 6374351239
                </p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right Column - Premium Minimalist Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="border border-border bg-card p-8 md:p-12 rounded-2xl relative group shadow-sm hover:shadow-md transition-all"
        >
          {/* Subtle form backdrop removed for enterprise structural clarity */}

          <form
            className="relative z-10 flex flex-col gap-6"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-sm font-bold uppercase tracking-[0.1em] text-foreground"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-muted/20 border border-border rounded-xl text-foreground text-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="Enter your name"
                disabled={isSubmitting}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-bold uppercase tracking-[0.1em] text-foreground"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-muted/20 border border-border rounded-xl text-foreground text-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="Enter your email address"
                disabled={isSubmitting}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-sm font-bold uppercase tracking-[0.1em] text-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-muted/20 border border-border rounded-xl text-foreground text-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                placeholder="How can I help you?"
                disabled={isSubmitting}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group/btn mt-4 relative w-full overflow-hidden rounded-xl p-[1px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all hover:opacity-90 active:scale-[0.98]"
            >
              <span className="relative inline-flex h-full w-full items-center justify-center rounded-xl bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] text-primary-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-3 w-5 h-5 animate-spin" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    Initiate Transfer{" "}
                    <ArrowRight className="ml-3 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
