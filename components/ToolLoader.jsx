'use client'

import dynamic from 'next/dynamic'

const toolMap = {
  'qr-generator':            dynamic(() => import('@/components/tools/QrGenerator')),
  'password-gen':            dynamic(() => import('@/components/tools/PasswordGen')),
  'unit-converter':          dynamic(() => import('@/components/tools/UnitConverter')),
  'youtube-thumbnail':       dynamic(() => import('@/components/tools/YoutubeThumbnail')),
  'image-compressor':        dynamic(() => import('@/components/tools/ImageCompressor')),
  'image-to-text':           dynamic(() => import('@/components/tools/ImageToText')),
  'signature-maker':         dynamic(() => import('@/components/tools/SignatureMaker')),
  'heic-to-jpg':             dynamic(() => import('@/components/tools/HeicToJpg')),
  'text-to-pdf':             dynamic(() => import('@/components/tools/TextToPdf')),
  'image-converter':         dynamic(() => import('@/components/tools/ImageConverter')),
  'image-resizer':           dynamic(() => import('@/components/tools/ImageResizer')),
  'image-cropper':           dynamic(() => import('@/components/tools/ImageCropper')),
  'word-counter':            dynamic(() => import('@/components/tools/WordCounter')),
  'case-converter':          dynamic(() => import('@/components/tools/CaseConverter')),
  'base64-tool':             dynamic(() => import('@/components/tools/Base64Tool')),
  'json-formatter':          dynamic(() => import('@/components/tools/JsonFormatter')),
  'lorem-ipsum':             dynamic(() => import('@/components/tools/LoremIpsum')),
  'color-picker':            dynamic(() => import('@/components/tools/ColorPicker')),

  'add-watermark':           dynamic(() => import('@/components/tools/AddWatermark')),
  'rotate-flip-image':       dynamic(() => import('@/components/tools/RotateFlipImage')),
  'metatag-generator':       dynamic(() => import('@/components/tools/MetaTagGenerator')),
  'text-to-speech':          dynamic(() => import('@/components/tools/TextToSpeech')),
  'text-to-slug':            dynamic(() => import('@/components/tools/TextToSlug')),
  'whatsapp-link-generator': dynamic(() => import('@/components/tools/WhatsAppLinkGenerator')),
  'favicon-generator':       dynamic(() => import('@/components/tools/FaviconGenerator')),
  'regex-tester':            dynamic(() => import('@/components/tools/RegexTester')),
  'og-preview-checker':      dynamic(() => import('@/components/tools/OgPreviewChecker')),
  'png-to-ico':              dynamic(() => import('@/components/tools/PngToIco')),
  'jfif-to-jpg':              dynamic(() => import('@/components/tools/JfifToJpg')),
  'png-to-jpg':              dynamic(() => import('@/components/tools/PngToJpg')),
  'color-palette-generator':              dynamic(() => import('@/components/tools/ColorPaletteGenerator')),
  'background-remover':              dynamic(() => import('@/components/tools/BackgroundRemover')),
  'audio-converter':              dynamic(() => import('@/components/tools/Audioconverter')),
  'mp4-to-mp3':              dynamic(() => import('@/components/tools/Mp4tomp3')),
  'video-compressor':        dynamic(() => import('@/components/tools/VideoCompressor')),
  'hijri-date-converter':    dynamic(() => import('@/components/tools/HijriDateConverter')),
  'today-islamic-date':      dynamic(() => import('@/components/tools/TodayIslamicDate')),
  'currency-converter':      dynamic(() => import('@/components/tools/CurrencyConverter')),
  'age-calculator':          dynamic(() => import('@/components/tools/AgeCalculator')),
  'percentage-calculator':   dynamic(() => import('@/components/tools/PercentageCalculator')),
  'format-converter':        dynamic(() => import('@/components/tools/FormatConverter')),
  'youtube-money-calculator': dynamic(() => import('@/components/tools/YoutubeMoneyCalculator')),
  'invoice-generator':       dynamic(() => import('@/components/tools/InvoiceGenerator')),
  'dollar-rate-comparison':  dynamic(() => import('@/components/tools/DollarRateComparison')),
  'discount-calculator':     dynamic(() => import('@/components/tools/DiscountCalculator')),
  'tip-calculator':          dynamic(() => import('@/components/tools/TipCalculator')),
  'gpa-calculator':          dynamic(() => import('@/components/tools/GpaCalculator')),
  'date-calculator':         dynamic(() => import('@/components/tools/DateCalculator')),
  'pregnancy-calculator':    dynamic(() => import('@/components/tools/PregnancyCalculator')),
  'scientific-calculator':   dynamic(() => import('@/components/tools/ScientificCalculator')),

}

export default function ToolLoader({ tool, ...props }) {
  const Component = toolMap[tool]
  if (!Component) return null
  return <Component {...props} />
}