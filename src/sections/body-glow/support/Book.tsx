import { useState } from "react";
import Navbar from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/sections/body-glow/components/Button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, Phone, Mail, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Zod schema for form validation
const bookingFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name contains invalid characters"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name contains invalid characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .max(20, "Phone number must be less than 20 characters")
    .regex(/^[\d\s+()-]+$/, "Please enter a valid phone number"),
  country: z.string().min(1, "Please select your country"),
  treatment: z.string().min(1, "Please select a treatment"),
  preferredLocation: z.string().optional(),
  travelDate: z.string().optional(),
  stayDuration: z.string().optional(),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be less than 1000 characters")
    .optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;
type FormErrors = Partial<Record<keyof BookingFormData, string>>;

const treatments = [
  "Hair Transplant",
  "Hair Regrowth / PRP",
  "Skin Rejuvenation",
  "Anti-Ageing Treatment",
  "Acne / Pigmentation",
  "Weight Loss",
  "Body Contouring",
  "Multiple Treatments",
  "Not Sure - Need Consultation",
];

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "UAE",
  "Singapore",
  "Germany",
  "Other",
];

const locations = [
  "Hyderabad",
  "Bangalore",
  "Chennai",
  "Coimbatore",
  "Vijayawada",
  "Vizag",
  "Any / Flexible",
];

const BookPage = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    treatment: "",
    preferredLocation: "",
    travelDate: "",
    stayDuration: "",
    message: "",
  });

  const validateForm = (): boolean => {
    const result = bookingFormSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: FormErrors = {};
      result.error.issues.forEach((error) => {
        const field = error.path[0] as keyof BookingFormData;
        if (!fieldErrors[field]) {
          fieldErrors[field] = error.message;
        }
      });
      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form data with Zod schema
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please check the form for errors and try again.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission (sanitized data would be sent to server)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Appointment Request Received!",
      description: "Our NRI coordinator will contact you within 24 hours.",
    });

    setIsSubmitting(false);
    setErrors({});
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
      treatment: "",
      preferredLocation: "",
      travelDate: "",
      stayDuration: "",
      message: "",
    });
  };

  const handleChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
              Book Before You Fly
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Secure Your NRI Priority Appointment
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Complete the form below and our NRI coordinator will contact you
              within 24 hours to plan your treatment schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl p-8 shadow-card">
                <iframe
                  loading="lazy"
                  src="https://api.leadconnectorhq.com/widget/form/zXK6NpRVjMbKHpaYCSxM"
                  style={{
                    width: "100%",
                    height: "750px",
                    border: "none",
                    borderRadius: "5px",
                  }}
                  id="inline-zXK6NpRVjMbKHpaYCSxM"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Weight Loss - Book Before You Fly"
                  data-height="781"
                  data-layout-iframe-id="inline-zXK6NpRVjMbKHpaYCSxM"
                  data-form-id="zXK6NpRVjMbKHpaYCSxM"
                  title="Weight Loss - Book Before You Fly"
                ></iframe>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* What to Expect */}
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                  What Happens Next?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">
                      NRI coordinator calls within 24 hours
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">
                      Virtual consultation with specialist
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">
                      Personalized treatment plan & quote
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">
                      Confirmed appointment slots
                    </span>
                  </li>
                </ul>
              </div>

              {/* Contact Options */}
              <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
                <h3 className="text-xl font-serif font-bold mb-4">
                  Prefer to Talk?
                </h3>
                <div className="space-y-4">
                  <a
                    href="tel:+919701501188"
                    className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                    aria-label="Call +91 9701501188"
                  >
                    <Phone className="h-5 w-5" />
                    +91 9701501188
                  </a>
                  <a
                    href="mailto:marketing@kolorsluxe.com"
                    className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                    marketing@kolorsluxe.com
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="bg-muted rounded-2xl p-6 text-center">
                <div className="text-3xl font-serif font-bold text-primary mb-2">
                  50,000+
                </div>
                <p className="text-sm text-muted-foreground">
                  NRIs trust Kolors for their treatments
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BookPage;
