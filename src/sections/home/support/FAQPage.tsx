// src/pages/FAQPage.tsx
import React, { useState } from "react";
import Tabs from "@/sections/home/components/Tabs"; // Import the Tabs component
import FAQSection from "@/sections/home/components/FAQSection"; // Import the FAQSection component

const FAQPage = {
  General: [
    {
      question: "What exactly is Kolors Luxe?",
      answer: (
        <>
          <p>
            Kolors Luxe is a dedicated premium care pathway created specifically
            for NRIs and international patients under Kolors Healthcare.
          </p>
          <p>
            It focuses on time efficiency, medical accountability, and
            personalized coordination for patients who visit India for a short
            duration.
          </p>
        </>
      ),
    },
    {
      question: "Is Kolors Luxe a separate company from Kolors Healthcare?",
      answer: (
        <>
          <p>No. </p>
          <p>
            Kolors Luxe is a specialized service division within Kolors
            Healthcare, not a franchise or third-party agency.
          </p>
          <p>
            It follows the same medical leadership, protocols, and ethics as
            Kolors Healthcare.
          </p>
        </>
      ),
    },
    {
      question: "Why was Kolors Luxe created?",
      answer: (
        <>
          <p>Because NRIs face challenges such as:</p>
          <ul>
            <li>Limited time in India</li>
            <li>Unfamiliar healthcare systems</li>
            <li>Concerns around hygiene, safety, and follow-up</li>
          </ul>
          <p>
            Kolors Luxe was created to remove these friction points and provide
            a globally comfortable experience.
          </p>
        </>
      ),
    },

    {
      question: "How long has Kolors Healthcare been operating?",
      answer: (
        <>
          <p>
            <b>Kolors Healthcare has been operating for 15+ years, with:</b>
          </p>
          <ul>
            <li>50+ clinics across India</li>
            <li>1 million+ satisfied customers</li>
            <li>Extensive experience with Indian and South-Asian body types</li>
          </ul>
          <p>Kolors Luxe builds on this foundation.</p>
        </>
      ),
    },

    {
      question: "How is Kolors Luxe different from regular Kolors services?",
      answer: (
        <>
          <p>
            <b>Kolors Luxe offers:</b>
          </p>
          <ul>
            <li>Priority scheduling</li>
            <li>Dedicated NRI coordinator</li>
            <li>Private treatment areas</li>
            <li>Senior doctor oversight</li>
            <li>Flexible international follow-ups</li>
          </ul>
          <p>
            Regular services cater to local walk-in patients, while Luxe is
            journey-managed.
          </p>
        </>
      ),
    },

    {
      question:
        "How is Kolors Luxe different from low-cost medical tourism clinics?",
      answer: (
        <>
          <p>
            <b>Unlike brokers or small clinics, Kolors Luxe:</b>
          </p>
          <ul>
            <li>Does not outsource care</li>
            <li>Does not over-promise outcomes</li>
            <li>Uses standardized protocols</li>
            <li>Maintains brand accountability</li>
          </ul>
          <p>There is no middleman between you and your doctor.</p>
        </>
      ),
    },

    {
      question: "Is Kolors Luxe a medical tourism agency?",
      answer: (
        <>
          <p>No.</p>

          <p>
            Kolors Luxe is a healthcare provider, not a facilitator or agent
          </p>
          <p>
            Your treatment is delivered directly by Kolors doctors, not partner
            clinics.
          </p>
        </>
      ),
    },

    {
      question: "Who is responsible for my treatment outcome?",
      answer: (
        <>
          <p>
            <b>Kolors Healthcare takes direct medical responsibility for:</b>
          </p>
          <ul>
            <li>Treatment planning</li>
            <li>Execution</li>
            <li>Monitoring</li>
            <li>Follow-ups</li>
          </ul>
          <p>Accountability stays within the brand.</p>
        </>
      ),
    },

    {
      question: "Are your doctors permanent or visiting consultants?",
      answer: (
        <>
          <p>
            <b>Kolors doctors and dermatologists are:</b>
          </p>
          <ul>
            <li>Registered medical professionals</li>
            <li>Long-term associates of Kolors</li>
            <li>Trained in Kolors protocols</li>
          </ul>
          <p>They are not short-term or freelance consultants.</p>
        </>
      ),
    },

    {
      question: "How do I know Kolors Luxe is not just a marketing promise?",
      answer: (
        <>
          <p>
            <b>Because:</b>
          </p>
          <ul>
            <li>Treatments are standardized across 50+ centers</li>
            <li>Results are documented over years</li>
            <li>Video testimonials are available</li>
            <li>Doctors are accessible for questions</li>
          </ul>
          <p>We encourage verification, not blind trust.</p>
        </>
      ),
    },

    {
      question: "Does Kolors Luxe follow international medical standards?",
      answer: (
        <>
          <p>Yes.</p>
          <p>
            <b> Kolors Luxe uses:</b>
          </p>
          <ul>
            <li>FDA-cleared equipment</li>
            <li>Clinically tested protocols</li>
            <li>International hygiene practices</li>
            <li>Ethical consent processes</li>
          </ul>
        </>
      ),
    },

    {
      question: "How transparent is Kolors Luxe about outcomes?",
      answer: (
        <>
          <p>
            <b>We believe in:</b>
          </p>
          <ul>
            <li>Honest expectation setting</li>
            <li>Explaining limitations clearly</li>
            <li>Saying “no” when needed</li>
          </ul>
          <p>We do not promise overnight or unrealistic transformations.</p>
        </>
      ),
    },

    {
      question: "Will I be pressured into additional treatments?",
      answer: (
        <>
          <p>No.</p>
          <p>
            {" "}
            Kolors Luxe follows a need-based medical approach, not sales-driven
            upselling.
          </p>
          <p>
            <b> Any optional add-on is:</b>
          </p>
          <ul>
            <li>Medically explained</li>
            <li>Clearly priced</li>
            <li>Entirely your choice</li>
          </ul>
        </>
      ),
    },

    {
      question: "What kind of patients typically choose Kolors Luxe?",
      answer: (
        <>
          <p>
            <b>Kolors Luxe is chosen by:</b>
          </p>
          <ul>
            <li>Working professionals visiting India briefly</li>
            <li>NRIs attending family events or weddings</li>
            <li>Patients who value safety over shortcuts</li>
            <li>Those who prefer non-surgical options</li>
          </ul>
        </>
      ),
    },

    {
      question: "Does Kolors Luxe provide continuity after I return home?",
      answer: (
        <>
          <p>Yes.</p>
          <p>
            <b> Kolors Luxe was designed for continuity, offering:</b>
          </p>
          <ul>
            <li>Online doctor follow-ups</li>
            <li>Coordinator access via WhatsApp</li>
            <li>Guidance across time zones</li>
          </ul>
          <p></p>
        </>
      ),
    },

    {
      question: "What happens if my expectations don’t match reality?",
      answer: (
        <>
          <p>We address it openly.</p>
          <p>
            {" "}
            Doctors review your case, explain realistic outcomes, and adjust
            plans where medically possible.
          </p>
        </>
      ),
    },

    {
      question:
        "Is Kolors Luxe suitable if I’ve had a bad experience elsewhere?",
      answer: (
        <>
          <p>Yes.</p>
          <p>
            <b> Many patients come to Kolors Luxe after:</b>
          </p>
          <ul>
            <li>Failed treatments</li>
            <li>Over-promised results</li>
            <li>Unsafe procedures</li>
          </ul>
          <p>Our consultations focus on correcting past mistakes safely.</p>
        </>
      ),
    },

    {
      question: "How does Kolors Luxe protect patient privacy?",
      answer: (
        <>
          <ul>
            <li>Secure digital records</li>
            <li>Controlled access to medical data</li>
            <li>No public sharing without consent</li>
          </ul>
          <p>Your privacy is treated as a priority.</p>
        </>
      ),
    },

    {
      question: "Why do NRIs choose Kolors Luxe over clinics abroad?",
      answer: (
        <>
          <p>
            <b>Because Kolors Luxe offers:</b>
          </p>
          <ul>
            <li>Comparable technology</li>
            <li>Significantly lower cost</li>
            <li>No waiting periods</li>
            <li>Experienced doctors</li>
            <li>Cultural and dietary familiarity</li>
          </ul>
          <p></p>
        </>
      ),
    },

    {
      question: "One-Line Brand Promise",
      answer: (
        <>
          <p>
            Kolors Luxe combines global medical standards with Indian expertise,
            designed specifically for NRIs who value safety, time, and
            transparency.
          </p>

          <p></p>
        </>
      ),
    },

    // More FAQs here...
  ],
  "Account & Profile": [
    {
      question: "How do I create an account?",
      answer: (
        <>
          <p>
            You can create an account using either your mobile number or Google
            account email. During signup, you'll be prompted to set a username,
            password, date of birth (DOB), and other basic details to complete
            your profile.
          </p>
          <p>
            Once your account is created, you can log in using your username and
            password. You can create multiple accounts using the same phone
            number or Google email, each with a different username.
          </p>
        </>
      ),
    },
    {
      question: "How do I login to my account?",
      answer: (
        <>
          <p>
            To login to your account, visit the login page and enter your
            username and password. If you've forgotten your password, you can
            reset it using the 'Forgot Password' option.
          </p>
        </>
      ),
    },
    // More FAQs here...
  ],
  // More categories here...
};

export default FAQPage;
