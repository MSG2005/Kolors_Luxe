import { lazy } from "react";
export const routes = [
  { path: "/", page: "home", Component: lazy(() => import("../pages/Home")) },
  {
    path: "/nri-packages",
    page: "home",
    Component: lazy(() => import("../sections/home/support/NriPackages")),
  },
  {
    path: "/why-india",
    page: "home",
    Component: lazy(() => import("../sections/home/support/WhyIndia")),
  },
  {
    path: "/locations",
    page: "home",
    Component: lazy(() => import("../sections/home/support/Locations")),
  },
  {
    path: "/thank-you",
    page: "home",
    Component: lazy(() => import("../sections/home/support/ThankYou")),
  },
  {
    path: "/book",
    page: "home",
    Component: lazy(() => import("../sections/home/support/Book")),
  },
  {
    path: "/declaration",
    page: "home",
    Component: lazy(() => import("../sections/home/support/Declaration")),
  },
  {
    path: "/disclaimer",
    page: "home",
    Component: lazy(() => import("../sections/home/support/Disclaimer")),
  },
  {
    path: "/international-patient-agreement",
    page: "home",
    Component: lazy(
      () => import("../sections/home/support/InternationalPatientAgreement"),
    ),
  },
  {
    path: "/procedure-consent-form",
    page: "home",
    Component: lazy(
      () => import("../sections/home/support/ProcedureConsentForm"),
    ),
  },
  {
    path: "/refund-policy",
    page: "home",
    Component: lazy(() => import("../sections/home/support/RefundPolicy")),
  },
  {
    path: "/terms-and-conditions",
    page: "home",
    Component: lazy(
      () => import("../sections/home/support/TermsAndConditions"),
    ),
  },
  {
    path: "/kolors-body-glow/",
    page: "body-glow",
    Component: lazy(() => import("../pages/BodyGlow")),
  },
  {
    path: "/kolors-body-glow/book",
    page: "body-glow",
    Component: lazy(() => import("../sections/body-glow/support/Book")),
  },
  {
    path: "/kolors-body-glow/declaration",
    page: "body-glow",
    Component: lazy(() => import("../sections/body-glow/support/Declaration")),
  },
  {
    path: "/kolors-body-glow/disclaimer",
    page: "body-glow",
    Component: lazy(() => import("../sections/body-glow/support/Disclaimer")),
  },
  {
    path: "/kolors-body-glow/international-patient-agreement",
    page: "body-glow",
    Component: lazy(
      () =>
        import("../sections/body-glow/support/InternationalPatientAgreement"),
    ),
  },
  {
    path: "/kolors-body-glow/procedure-consent-form",
    page: "body-glow",
    Component: lazy(
      () => import("../sections/body-glow/support/ProcedureConsentForm"),
    ),
  },
  {
    path: "/kolors-body-glow/refund-policy",
    page: "body-glow",
    Component: lazy(() => import("../sections/body-glow/support/RefundPolicy")),
  },
  {
    path: "/kolors-body-glow/terms-and-conditions",
    page: "body-glow",
    Component: lazy(
      () => import("../sections/body-glow/support/TermsAndConditions"),
    ),
  },
  {
    path: "/kolors-glow-hub/",
    page: "glow-hub",
    Component: lazy(() => import("../pages/GlowHub")),
  },
  {
    path: "/kolors-glow-hub/book",
    page: "glow-hub",
    Component: lazy(() => import("../sections/glow-hub/support/Book")),
  },
  {
    path: "/kolors-glow-hub/declaration",
    page: "glow-hub",
    Component: lazy(() => import("../sections/glow-hub/support/Declaration")),
  },
  {
    path: "/kolors-glow-hub/disclaimer",
    page: "glow-hub",
    Component: lazy(() => import("../sections/glow-hub/support/Disclaimer")),
  },
  {
    path: "/kolors-glow-hub/international-patient-agreement",
    page: "glow-hub",
    Component: lazy(
      () =>
        import("../sections/glow-hub/support/InternationalPatientAgreement"),
    ),
  },
  {
    path: "/kolors-glow-hub/procedure-consent-form",
    page: "glow-hub",
    Component: lazy(
      () => import("../sections/glow-hub/support/ProcedureConsentForm"),
    ),
  },
  {
    path: "/kolors-glow-hub/refund-policy",
    page: "glow-hub",
    Component: lazy(() => import("../sections/glow-hub/support/RefundPolicy")),
  },
  {
    path: "/kolors-glow-hub/terms-and-conditions",
    page: "glow-hub",
    Component: lazy(
      () => import("../sections/glow-hub/support/TermsAndConditions"),
    ),
  },
  {
    path: "/kolors-hair-care/",
    page: "hair-care",
    Component: lazy(() => import("../pages/HairCare")),
  },
  {
    path: "/kolors-hair-care/book",
    page: "hair-care",
    Component: lazy(() => import("../sections/hair-care/support/Book")),
  },
  {
    path: "/kolors-hair-care/declaration",
    page: "hair-care",
    Component: lazy(() => import("../sections/hair-care/support/Declaration")),
  },
  {
    path: "/kolors-hair-care/disclaimer",
    page: "hair-care",
    Component: lazy(() => import("../sections/hair-care/support/Disclaimer")),
  },
  {
    path: "/kolors-hair-care/international-patient-agreement",
    page: "hair-care",
    Component: lazy(
      () =>
        import("../sections/hair-care/support/InternationalPatientAgreement"),
    ),
  },
  {
    path: "/kolors-hair-care/procedure-consent-form",
    page: "hair-care",
    Component: lazy(
      () => import("../sections/hair-care/support/ProcedureConsentForm"),
    ),
  },
  {
    path: "/kolors-hair-care/refund-policy",
    page: "hair-care",
    Component: lazy(() => import("../sections/hair-care/support/RefundPolicy")),
  },
  {
    path: "/kolors-hair-care/terms-and-conditions",
    page: "hair-care",
    Component: lazy(
      () => import("../sections/hair-care/support/TermsAndConditions"),
    ),
  },
  {
    path: "/kolors-hair-care/thank-you",
    page: "hair-care",
    Component: lazy(() => import("../sections/hair-care/support/ThankYou")),
  },
  {
    path: "/kolors-travel-information/",
    page: "travel",
    Component: lazy(() => import("../pages/TravelInformation")),
  },
  {
    path: "/kolors-travel-information/book",
    page: "travel",
    Component: lazy(() => import("../sections/travel/support/Book")),
  },
  {
    path: "/kolors-travel-information/declaration",
    page: "travel",
    Component: lazy(() => import("../sections/travel/support/Declaration")),
  },
  {
    path: "/kolors-travel-information/disclaimer",
    page: "travel",
    Component: lazy(() => import("../sections/travel/support/Disclaimer")),
  },
  {
    path: "/kolors-travel-information/international-patient-agreement",
    page: "travel",
    Component: lazy(
      () => import("../sections/travel/support/InternationalPatientAgreement"),
    ),
  },
  {
    path: "/kolors-travel-information/procedure-consent-form",
    page: "travel",
    Component: lazy(
      () => import("../sections/travel/support/ProcedureConsentForm"),
    ),
  },
  {
    path: "/kolors-travel-information/refund-policy",
    page: "travel",
    Component: lazy(() => import("../sections/travel/support/RefundPolicy")),
  },
  {
    path: "/kolors-travel-information/terms-and-conditions",
    page: "travel",
    Component: lazy(
      () => import("../sections/travel/support/TermsAndConditions"),
    ),
  },
];
export const redirects = [
  {
    from: "/kolors-body-glow/nri-glow-and-go",
    to: "/nri-packages",
  },
  {
    from: "/kolors-body-glow/skin-glow",
    to: "/kolors-glow-hub/",
  },
  {
    from: "/kolors-body-glow/hair-renewal",
    to: "/kolors-hair-care/",
  },
  {
    from: "/kolors-travel-information/skin-glow",
    to: "/kolors-glow-hub/",
  },
  {
    from: "/kolors-travel-information/hair-renewal",
    to: "/kolors-hair-care/",
  },
  {
    from: "/hair",
    to: "/kolors-hair-care/",
  },
  {
    from: "/skin",
    to: "/kolors-glow-hub/",
  },
  {
    from: "/weight-loss",
    to: "/kolors-body-glow/",
  },
  {
    from: "/kolors-body-glow/thank-you",
    to: "/thank-you",
  },
  {
    from: "/kolors-glow-hub/thank-you",
    to: "/thank-you",
  },
  {
    from: "/kolors-travel-information/thank-you",
    to: "/thank-you",
  },
  {
    from: "/faq",
    to: "/#faqs",
  },
];
