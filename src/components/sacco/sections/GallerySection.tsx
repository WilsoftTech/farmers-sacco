'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// ── Data ──────────────────────────────────────────────────────────────────────

type Category = 'All' | 'Events' | 'Farming' | 'Community' | 'Meetings';

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: Exclude<Category, 'All'>;
  tall?: boolean; // span 2 rows for masonry effect
}

const categories: Category[] = [
  'All',
  'Events',
  'Farming',
  'Community',
  'Meetings',
];

const categoryColors: Record<Exclude<Category, 'All'>, string> = {
  Events: 'bg-amber-500/90 text-white',
  Farming: 'bg-green-600/90 text-white',
  Community: 'bg-emerald-500/90 text-white',
  Meetings: 'bg-teal-600/90 text-white',
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80',
    title: 'Coffee farmers at work',
    category: 'Farming',
    tall: true,
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80',
    title: 'Annual General Meeting',
    category: 'Events',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
    title: 'Banana plantation visit',
    category: 'Farming',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80',
    title: 'Community outreach',
    category: 'Community',
    tall: true,
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80',
    title: 'Rukungiri landscape',
    category: 'Community',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80',
    title: 'Farmers training session',
    category: 'Meetings',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80',
    title: 'SACCO office activities',
    category: 'Meetings',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
    title: 'Financial literacy workshop',
    category: 'Events',
  },
];

// ── Animation Variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      className="relative py-20 md:py-28"
      style={{ backgroundColor: '#FFF8E7' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="mb-12 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-700"
          >
            Gallery
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
          >
            Moments from Our Community
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-gray-600"
          >
            Celebrating our members, events, and community impact
          </motion.p>
        </div>

        {/* ── Filter Tabs ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10 flex justify-center"
        >
          <Tabs
            value={activeCategory}
            onValueChange={(val) => setActiveCategory(val as Category)}
          >
            <TabsList className="h-auto gap-1 rounded-full bg-white/70 p-1.5 shadow-sm backdrop-blur-sm">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className={cn(
                    'rounded-full px-5 py-2 text-sm font-medium transition-all duration-300',
                    'data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:shadow-md',
                    'hover:bg-green-50 hover:text-green-700'
                  )}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* ── Gallery Grid ────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                layout
                className={cn(
                  'group relative cursor-pointer overflow-hidden rounded-xl shadow-md',
                  item.tall && 'row-span-2'
                )}
                onClick={() => setSelectedItem(item)}
              >
                {/* Image */}
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Category Badge */}
                <Badge
                  className={cn(
                    'absolute left-3 top-3 z-10 border-0 text-xs font-medium shadow-sm',
                    categoryColors[item.category]
                  )}
                >
                  {item.category}
                </Badge>

                {/* Title on hover */}
                <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="flex items-center gap-2">
                    <Camera className="h-4 w-4 text-white/80" />
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center text-gray-500">
            <Camera className="mx-auto mb-3 h-12 w-12 opacity-40" />
            <p className="text-lg">No images in this category yet.</p>
          </div>
        )}
      </div>

      {/* ── Lightbox Dialog ────────────────────────────────────────── */}
      <Dialog
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent
          className="max-w-3xl border-0 bg-black/95 p-0 backdrop-blur-md sm:max-w-4xl"
          showCloseButton={false}
        >
          {selectedItem && (
            <div className="relative overflow-hidden rounded-lg">
              {/* Close button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image */}
              <img
                src={selectedItem.src.replace('w=600', 'w=1200')}
                alt={selectedItem.title}
                className="max-h-[80vh] w-full object-contain"
              />

              {/* Bottom info bar */}
              <div className="flex items-center justify-between bg-black/60 px-5 py-4 backdrop-blur-sm">
                <DialogTitle className="text-base font-semibold text-white sm:text-lg">
                  {selectedItem.title}
                </DialogTitle>
                <Badge
                  className={cn(
                    'border-0 text-xs font-medium',
                    categoryColors[selectedItem.category]
                  )}
                >
                  {selectedItem.category}
                </Badge>
              </div>

              <DialogDescription className="sr-only">
                {selectedItem.title} - {selectedItem.category} category photo from Rukungiri Farmers SACCO gallery
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
