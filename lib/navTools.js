/* Shared tool list: navbar menus, sitewide search, recent tools and related tools all read from here. */
import {
  Cake,
  HandCoins,
  GraduationCap,
  BadgeDollarSign,
  ReceiptText,
  Scale,
  Percent,
  QrCode,
  Lock,
  Ruler,
  Youtube,
  Image as ImageIcon,
  PenTool,
  FileText,
  FileImage,
  Crop,
  Maximize2,
  AlignLeft,
  CaseSensitive,
  Braces,
  Binary,
  Pipette,
  FileOutput,
  FileInput,
  FileDown,
  PenLine,
  Layers,
  RotateCw,
  Droplets,
  Tag,
  Volume2,
  Link2,
  Shield,
  Globe,
  Code2,
  MessageCircle,
  Palette,
  Scissors,
  Eraser,
  Music,
  Video,
  Clapperboard,
  CalendarDays,
  Moon,
  Banknote,
  Calculator,
  CalendarRange,
  Baby,
} from "lucide-react";

// ─────────────────────────────────────────
// DATA
// ─────────────────────────────────────────

/* Navbar menus. Each menu has groups; the group name is also shown in search
   and used for "related tools" rows, so keep similar tools together. */
export const textTools = [
  {
    group: "Writing Tools",
    tools: [
      { href: "/word-counter",       icon: AlignLeft,     color: "#6366F1", label: "Word Counter"       },
      { href: "/case-converter",     icon: CaseSensitive, color: "#8B5CF6", label: "Case Converter"     },
      { href: "/lorem-ipsum",        icon: FileText,      color: "#A855F7", label: "Lorem Ipsum"        },
      { href: "/text-to-slug",       icon: Link2,         color: "#0EA5E9", label: "Text to Slug"       },
      { href: "/metatag-generator",  icon: Tag,           color: "#10B981", label: "Meta Tag Generator" },
      { href: "/text-to-pdf",        icon: FileText,      color: "#D946EF", label: "Text to PDF"        },
      { href: "/text-to-speech",     icon: Volume2,       color: "#6366F1", label: "Text to Speech"     },
    ],
  },
  {
    group: "Developer Tools",
    tools: [
      { href: "/json-formatter",          icon: Braces,        color: "#10B981", label: "JSON Formatter" },
      { href: "/base64-tool",             icon: Binary,        color: "#14B8A6", label: "Base64 Tool" },
      { href: "/regex-tester",            icon: Code2,         color: "#8B5CF6", label: "Regex Tester" },
      { href: "/og-preview-checker",      icon: Globe,         color: "#3B82F6", label: "OG Preview Checker" },
      { href: "/whatsapp-link-generator", icon: MessageCircle, color: "#22C55E", label: "WhatsApp Link Generator" },
      { href: "/password-gen",            icon: Lock,          color: "#F59E0B", label: "Password Generator" },
    ],
  },
];

export const imageTools = [
  { href: "/image-compressor",   icon: Layers,    color: "#06B6D4", label: "Image Compressor"    },
  { href: "/image-resizer",      icon: Maximize2, color: "#8B5CF6", label: "Image Resizer"       },
  { href: "/image-cropper",      icon: Crop,      color: "#D946EF", label: "Image Cropper"       },
  { href: "/image-converter",    icon: ImageIcon, color: "#3B82F6", label: "Image Converter"     },
  { href: "/background-remover", icon: Eraser,    color: "#9333EA", label: "Background Remover"  },
  { href: "/png-to-ico",         icon: FileImage, color: "#F59E0B", label: "PNG to ICO"          },
  { href: "/heic-to-jpg",        icon: FileImage, color: "#F97316", label: "HEIC to JPG"         },
  { href: "/png-to-jpg",         icon: FileImage, color: "#EC4899", label: "PNG to JPG"          },
  { href: "/jfif-to-jpg",        icon: FileImage, color: "#14B8A6", label: "JFIF to JPG"         },
  { href: "/webp-to-jpg",        icon: FileImage, color: "#2563EB", label: "WebP to JPG"         },
  { href: "/jpg-to-webp",        icon: FileImage, color: "#0F766E", label: "JPG to WebP"         },
  { href: "/webp-to-png",        icon: FileImage, color: "#7C3AED", label: "WebP to PNG"         },
  { href: "/avif-to-jpg",        icon: FileImage, color: "#EA580C", label: "AVIF to JPG"         },
  { href: "/image-to-text",      icon: ImageIcon, color: "#6366F1", label: "Image to Text"       },
  { href: "/rotate-flip-image",  icon: RotateCw,  color: "#0D9488", label: "Rotate & Flip Image" },
  { href: "/add-watermark",      icon: Shield,    color: "#059669", label: "Add Watermark"       },
];

export const mediaTools = [
  { group: "Image Tools", tools: imageTools },
  {
    group: "Design Tools",
    tools: [
      { href: "/color-picker",            icon: Pipette, color: "#EC4899", label: "Color Picker"            },
      { href: "/color-palette-generator", icon: Palette, color: "#8B5CF6", label: "Color Palette Generator" },
      { href: "/qr-generator",            icon: QrCode,  color: "#0EA5E9", label: "QR Generator"            },
      { href: "/signature-maker",         icon: PenTool, color: "#F97316", label: "Signature Maker"         },
      { href: "/favicon-generator",       icon: Palette, color: "#F59E0B", label: "Favicon Generator"       },
      { href: "/youtube-thumbnail",       icon: Youtube, color: "#EF4444", label: "YouTube Thumbnail"       },
    ],
  },
  {
    group: "Audio & Video",
    tools: [
      { href: "/audio-converter",  icon: Music,        color: "#E11D48", label: "Audio Converter"  },
      { href: "/mp4-to-mp3",       icon: Video,        color: "#7C3AED", label: "MP4 to MP3"       },
      { href: "/video-compressor", icon: Clapperboard, color: "#0891B2", label: "Video Compressor" },
    ],
  },
];

export const calcTools = [
  {
    group: "Money Tools",
    tools: [
      { href: "/currency-converter",       icon: Banknote,        color: "#0369A1", label: "Currency Converter"       },
      { href: "/dollar-rate-comparison",   icon: Scale,           color: "#15803D", label: "Dollar Rate Comparison"   },
      { href: "/youtube-money-calculator", icon: BadgeDollarSign, color: "#DC2626", label: "YouTube Money Calculator" },
      { href: "/invoice-generator",        icon: ReceiptText,     color: "#4338CA", label: "Invoice Generator"        },
    ],
  },
  {
    group: "Everyday Calculators",
    tools: [
      { href: "/age-calculator",        icon: Cake,    color: "#BE123C", label: "Age Calculator"        },
      { href: "/percentage-calculator", icon: Percent, color: "#6D28D9", label: "Percentage Calculator" },
      { href: "/unit-converter",        icon: Ruler,   color: "#84CC16", label: "Unit Converter"        },
      { href: "/discount-calculator",   icon: Tag,           color: "#EA580C", label: "Discount Calculator"   },
      { href: "/tip-calculator",        icon: HandCoins,     color: "#0D9488", label: "Tip Calculator"        },
      { href: "/gpa-calculator",        icon: GraduationCap, color: "#1D4ED8", label: "GPA Calculator"        },
      { href: "/scientific-calculator", icon: Calculator,    color: "#475569", label: "Scientific Calculator" },
      { href: "/date-calculator",       icon: CalendarRange, color: "#0E7490", label: "Date Calculator"       },
      { href: "/pregnancy-calculator",  icon: Baby,          color: "#DB2777", label: "Pregnancy Calculator"  },
    ],
  },
  {
    group: "Islamic Date",
    tools: [
      { href: "/today-islamic-date",   icon: Moon,         color: "#047857", label: "Today Islamic Date"   },
      { href: "/hijri-date-converter", icon: CalendarDays, color: "#B45309", label: "Hijri Date Converter" },
    ],
  },
];

export const pdfTools = [
  { href: "https://pdflinx.com/sign-pdf",       icon: PenLine,    color: "#8B5CF6", label: "Sign PDF"     },
  { href: "https://pdflinx.com/merge-pdf",      icon: Layers,     color: "#3B82F6", label: "Merge PDF"    },
  { href: "https://pdflinx.com/compress-pdf",   icon: FileDown,   color: "#EC4899", label: "Compress PDF" },
  { href: "https://pdflinx.com/split-pdf",      icon: Scissors,   color: "#10B981", label: "Split PDF"    },
  { href: "https://pdflinx.com/image-to-pdf",   icon: FileOutput, color: "#EF4444", label: "JPG to PDF"   },
  { href: "https://pdflinx.com/pdf-to-jpg",     icon: FileInput,  color: "#F97316", label: "PDF to JPG"   },
];

/* Flat list of on-site tools: { href, label, color, icon, group } */
export const siteTools = [textTools, mediaTools, calcTools].flatMap((menu) =>
  menu.flatMap((s) => s.tools.map((t) => ({ ...t, group: s.group })))
);

export const findTool = (href) => siteTools.find((t) => t.href === href);
