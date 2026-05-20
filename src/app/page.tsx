"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSmallSizeMediumTitles"
        background="noise"
        cardStyle="layered-gradient"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Learn English"
      button={{
        text: "Book Lesson",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Master English with Confidence"
      description="Personalized English tutoring tailored to your goals. Whether for business, exams, or casual conversation, achieve fluency with professional support."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cool-student-man-notebook_1149-1788.jpg",
          alt: "Smiling student with notebook",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-student-sitting-table-use-laptop_1157-27564.jpg",
          alt: "Student studying online",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-sitting-by-table-cafe-with-laptop-computer-while-reading-book-drinking-coffee_171337-5590.jpg",
          alt: "Professional man learning",
        },
        {
          src: "http://img.b2bpic.net/free-photo/students-raising-their-hands-class_1098-1010.jpg",
          alt: "Teenager studying in library",
        },
        {
          src: "http://img.b2bpic.net/free-photo/mixed-race-teenagers-study-school-course-from-home-exercises_273609-44840.jpg",
          alt: "Mixed race teenagers study from home",
        },
      ]}
      buttons={[
        {
          text: "Start Learning",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "10+ Years Experience",
        },
        {
          type: "text",
          text: "Tailored Curriculum",
        },
        {
          type: "text",
          text: "Flexible Online Lessons",
        },
        {
          type: "text",
          text: "IELTS & TOEFL Prep",
        },
        {
          type: "text",
          text: "Business English Focus",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="About Your Teacher"
      description="With over 10 years of experience, I specialize in helping non-native speakers master English for personal and professional growth. My method focuses on practical, real-world application."
      metrics={[
        {
          value: "1000+",
          title: "Students Taught",
        },
        {
          value: "10y",
          title: "Experience",
        },
        {
          value: "95%",
          title: "Goal Achievement",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/happy-black-teacher-talking-her-students-while-giving-math-lesson-classroom_637285-9444.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Grammar & Writing",
          tags: [
            "Grammar",
            "Writing",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-colorful-overloaded-bullet-journal_23-2150168570.jpg",
        },
        {
          id: "f2",
          title: "Conversational Skills",
          tags: [
            "Speaking",
            "Fluency",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/literacy-abc-icon-alphabet-concept_53876-120483.jpg",
        },
        {
          id: "f3",
          title: "Exam Preparation",
          tags: [
            "IELTS",
            "TOEFL",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/dictionary-definition-word_93675-129376.jpg",
        },
      ]}
      title="Tutoring Services"
      description="Focused programs designed for your success."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "50+",
          description: "Certifications Earned",
        },
        {
          id: "m2",
          value: "500+",
          description: "English Essays Corrected",
        },
        {
          id: "m3",
          value: "12",
          description: "Countries Reached",
        },
      ]}
      title="Success Stories"
      description="Impact that speaks for itself."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Elena P.",
          role: "Student",
          testimonial: "I improved my IELTS score significantly in just three months!",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-business-embrace-confidence-posing-beauty-black-african-american-isolated-gray-background_640221-39.jpg",
        },
        {
          id: "2",
          name: "Hiroshi T.",
          role: "Professional",
          testimonial: "Best English tutor, clear explanations.",
          imageSrc: "http://img.b2bpic.net/free-photo/student-online-cute-guy-checked-shirt-with-glasses-studying-computer-confused-about-class_140725-164242.jpg",
        },
        {
          id: "3",
          name: "Maria G.",
          role: "Student",
          testimonial: "Patient, knowledgeable, and professional.",
          imageSrc: "http://img.b2bpic.net/free-photo/thinking-difficult-task_1098-22044.jpg",
        },
        {
          id: "4",
          name: "David W.",
          role: "Professional",
          testimonial: "Finally confident in business meetings.",
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-studying-teen-girl_23-2147666583.jpg",
        },
        {
          id: "5",
          name: "Sonia K.",
          role: "Student",
          testimonial: "Highly recommended for all levels.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-library-writing_23-2148680198.jpg",
        },
      ]}
      title="What Students Say"
      description="Trusted by learners globally."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How do sessions work?",
          content: "Sessions are held via Zoom with personalized lesson plans.",
        },
        {
          id: "q2",
          title: "Do you offer group classes?",
          content: "Yes, I offer small group workshops for intensive practice.",
        },
        {
          id: "q3",
          title: "Can I cancel a lesson?",
          content: "Lessons can be canceled up to 24 hours in advance.",
        },
      ]}
      mediaAnimation="slide-up"
      title="Questions?"
      description="Find answers here."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/school-teacher-teaching-students-learning-concept_53876-139652.jpg"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="Language Insights"
      description="Latest tips to help you master English."
      blogs={[
        {
          id: "b1",
          category: "Tips",
          title: "Mastering English Idioms",
          excerpt: "Unlocking idioms for natural speech.",
          imageSrc: "http://img.b2bpic.net/free-photo/headphones-used-learning-new-language_23-2148293475.jpg",
          authorName: "Teacher",
          authorAvatar: "http://img.b2bpic.net/free-photo/young-blonde-charming-female-isolated_176474-79286.jpg",
          date: "Oct 2024",
        },
        {
          id: "b2",
          category: "Business",
          title: "Writing Better Emails",
          excerpt: "Professional correspondence hacks.",
          imageSrc: "http://img.b2bpic.net/free-photo/elderly-man-is-using-computer-laptop_53876-16114.jpg",
          authorName: "Teacher",
          authorAvatar: "http://img.b2bpic.net/free-photo/vertical-shot-joyful-black-multiplier-blinks-with-eyes_273609-43895.jpg",
          date: "Sept 2024",
        },
        {
          id: "b3",
          category: "Fun",
          title: "English through Cinema",
          excerpt: "Improving listening with films.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-different-snacks-with-movie-written-notepad-dark-background_140725-136866.jpg",
          authorName: "Teacher",
          authorAvatar: "http://img.b2bpic.net/free-photo/pleased-pretty-caucasian-female-call-center-operator-headphones-sitting-desk-with-office-tools-gesturing-victory-sign_141793-122400.jpg",
          date: "Aug 2024",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in touch"
      title="Ready to get started?"
      description="Fill in the details to schedule a consultation."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Learn English"
      columns={[
        {
          title: "Links",
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
