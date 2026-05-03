'use client';

import { motion } from 'framer-motion';
import { CircleHelp } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How do I become a member?',
    answer:
      'Becoming a member is simple! Visit any of our branches with a valid national ID, two passport photos, and a minimum opening deposit of UGX 10,000. Our staff will guide you through the registration process.',
  },
  {
    question: 'What are the interest rates on savings?',
    answer:
      'Our savings interest rates range from 5% to 10% per annum depending on the product. Fixed deposits earn the highest rates. Interest is calculated quarterly and credited to your account.',
  },
  {
    question: 'How long does loan processing take?',
    answer:
      'Qualified members can have their loans approved within 48 hours. Emergency loans are processed even faster. The process includes application review, credit assessment, and disbursement.',
  },
  {
    question: 'What types of loans are available?',
    answer:
      'We offer Development Loans, Emergency Loans, School Fees Loans, Agriculture Loans, Salary Advances, and Group Financing. Each is tailored to specific member needs with competitive rates.',
  },
  {
    question: 'Can I access my account online?',
    answer:
      'Yes! Our digital banking platform allows you to check balances, transfer funds, apply for loans, and view statements from your phone or computer anytime, anywhere.',
  },
  {
    question: 'What is the minimum savings amount?',
    answer:
      'You can open a regular savings account with as little as UGX 10,000. Fixed deposits start from UGX 500,000. There\'s no maximum limit on deposits.',
  },
  {
    question: 'How are loan interest rates calculated?',
    answer:
      'Our loan rates vary by product: Agriculture loans from 8% p.a., School fees loans from 10% p.a., Development loans from 12% p.a. Rates are calculated on a reducing balance basis.',
  },
  {
    question: 'Do you offer financial literacy training?',
    answer:
      'Absolutely! We conduct regular workshops and training sessions on savings, budgeting, investment, and agricultural business management. These are free for all members.',
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-[#FFF8E7] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center md:mb-14"
        >
          <span className="mb-3 inline-block rounded-full bg-[#D4A017]/15 px-4 py-1.5 text-sm font-semibold text-[#D4A017]">
            FAQ
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border border-gray-200 bg-white px-6 shadow-sm transition-shadow duration-200 data-[state=open]:shadow-md mb-3"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-gray-900 hover:no-underline [&[data-state=open]>svg]:text-[#0F5132] [&[data-state=open]]:text-[#0F5132]">
                  <span className="flex items-center gap-3">
                    <CircleHelp className="h-5 w-5 shrink-0 text-[#D4A017]" />
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-gray-600 pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
