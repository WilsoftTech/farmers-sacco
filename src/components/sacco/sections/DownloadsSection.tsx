'use client'

import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const documents = [
  {
    title: 'Membership Application Form',
    description: 'Apply to become a member of Rukungiri Farmers SACCO',
  },
  {
    title: 'Loan Application Form',
    description: 'Apply for agricultural, personal, or business loans',
  },
  {
    title: 'Savings Account Opening Form',
    description: 'Open a new savings account with our SACCO',
  },
  {
    title: 'Annual Report 2023',
    description: 'Comprehensive report on our financial performance',
  },
  {
    title: 'Financial Statements',
    description: 'Audited financial statements and records',
  },
  {
    title: 'SACCO Bylaws',
    description: 'Governing rules and regulations of the SACCO',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function DownloadsSection() {
  function handleDownload(title: string) {
    toast.info('Download starting...', {
      description: `${title} will be downloaded shortly.`,
    })
  }

  return (
    <section id="downloads" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-100 text-amber-700 mb-4">
            Downloads
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Forms & Documents
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Download the necessary forms and documents to get started with our services.
            All documents are available in PDF format.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {documents.map((doc) => (
            <motion.div key={doc.title} variants={cardVariants}>
              <Card className="h-full border-0 shadow-md hover:shadow-lg transition-shadow duration-300 group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                      <FileText className="h-6 w-6 text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1 leading-snug">
                        {doc.title}
                      </h3>
                      <p className="text-sm text-gray-500">{doc.description}</p>
                    </div>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <Button
                      onClick={() => handleDownload(doc.title)}
                      variant="ghost"
                      className="w-full text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 font-medium"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
