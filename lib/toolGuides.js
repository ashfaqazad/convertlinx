// Extra written guidance shown below the tool on selected tool pages (keyed by slug).
// Each entry: intro (why/when), steps (how to use), tips, faqs (visible only, no schema),
// links (related tools and guides). Text is plain; no claims about speed, ranking or user numbers.

export const TOOL_GUIDES = {
  "word-counter": {
    intro:
      "A word count matters whenever a limit decides whether your text is accepted: a university essay, a scholarship statement, a meta description, a tweet, a product title or a subtitle file. Counting by eye is unreliable and the count shown in different programs can disagree, because each one treats hyphens, numbers and line breaks in its own way.",
    steps: [
      "Paste or type your text into the box. The counts update as you edit, so there is no button to press.",
      "Read the words, characters (with and without spaces), sentences and paragraphs.",
      "If you are close to a limit, trim the longest sentences first, then re-read the count.",
      "Use the reading time as a guide for speeches and videos, then do a timed read aloud to confirm it.",
    ],
    tips: [
      "Check which count the limit refers to. Applications often limit characters including spaces, while essays limit words.",
      "Paste text without the title, references or captions if the limit excludes them.",
      "For search snippets, keep a title short enough to be shown in full and write the description for people, not for a number.",
    ],
    faqs: [
      { q: "Why does my word processor show a different count?", a: "Programs differ in how they treat hyphenated words, slashes, numbers and symbols. Use the count your reader or portal uses, and leave a small margin." },
      { q: "Are spaces counted as characters?", a: "Both versions are shown, with spaces and without, so you can match whichever rule applies." },
      { q: "How is reading time worked out?", a: "It divides the word count by an average reading speed. Real speed varies with the reader and the subject, so treat it as an estimate." },
      { q: "Can I count words in another language?", a: "Languages that separate words with spaces count well. Languages written without spaces between words, such as Chinese, are better judged by characters." },
    ],
    links: [
      ["/case-converter", "Case Converter"],
      ["/text-to-slug", "Text to Slug"],
      ["/lorem-ipsum", "Lorem Ipsum Generator"],
      ["/blog/free-online-word-counter-tool", "Guide: word count targets"],
    ],
  },

  "image-compressor": {
    intro:
      "Large photos slow down websites and are rejected by upload forms with a size limit. Compressing an image reduces the file size so it loads faster, fits in an email and meets the limit of a job portal or school form. The trick is to shrink it as far as you can without the picture starting to look blocky.",
    steps: [
      "Add one image or a batch of images by dragging them in or choosing them from your device.",
      "Pick a quality level. Start high, then lower it only if the file is still too big.",
      "Compare the result with the original by zooming in on faces, text and edges.",
      "Download the compressed copy and keep the original untouched.",
    ],
    tips: [
      "If a limit is strict, reduce the dimensions as well. A photo straight from a phone is far larger than any screen needs. The Image Resizer handles that.",
      "Screenshots with text and flat colours usually compress better as PNG, while photographs suit JPG or WebP.",
      "Compress once from the original. Compressing a compressed JPG again adds more loss each time.",
    ],
    faqs: [
      { q: "Will compression make my picture blurry?", a: "A moderate setting is usually hard to notice, but a very low quality setting produces visible blocks, especially around text. Check the result before you use it." },
      { q: "Which format compresses best?", a: "For photographs, WebP and JPG give small files. For flat graphics and logos, PNG keeps edges sharp." },
      { q: "Can I get back the original quality afterwards?", a: "No. Compression removes detail permanently, so always keep the original file." },
      { q: "Is there a limit to how many files I can compress?", a: "Processing happens on your own device, so the practical limit depends on its memory. Very large batches are easier in smaller groups." },
    ],
    links: [
      ["/image-resizer", "Image Resizer"],
      ["/image-converter", "Image Converter"],
      ["/png-to-jpg", "PNG to JPG"],
      ["/blog/compress-images-without-losing-quality", "Guide: compress without losing quality"],
    ],
  },

  "qr-generator": {
    intro:
      "A QR code turns a link, a Wi-Fi login or a piece of text into a square a phone camera can read. They are useful on printed material where typing a long address would be a chore: menus, posters, business cards, product boxes and event tickets.",
    steps: [
      "Decide what the code should open, such as a page address, text or a Wi-Fi login.",
      "Type or paste it into the input and watch the code appear.",
      "Download the image and test it with at least two different phones before you print.",
      "Place it on a plain background with a clear margin around it.",
    ],
    tips: [
      "Use a short, final web address. A longer address makes a denser code that is harder to scan from far away.",
      "Keep strong contrast between the dark squares and the light background.",
      "Print it large enough for the distance it will be scanned from. A poster code needs to be much bigger than one on a business card.",
      "Never change a link that is already printed. Put a page you control behind the code so you can update the content later.",
    ],
    faqs: [
      { q: "Do QR codes expire?", a: "A code that holds the text or link directly does not expire. It only stops being useful if the page it points to disappears." },
      { q: "Why will my code not scan?", a: "The usual causes are low contrast, a small print size, a missing margin, or a design that covers part of the code." },
      { q: "What can a QR code contain?", a: "Web addresses, plain text, phone numbers, email addresses and Wi-Fi details are the most common contents." },
      { q: "Can I use the code on printed material?", a: "Yes. The image you download is yours to use on your own cards, menus and posters." },
    ],
    links: [
      ["/whatsapp-link-generator", "WhatsApp Link Generator"],
      ["/password-gen", "Password Generator"],
      ["/image-resizer", "Image Resizer"],
      ["/blog/how-to-generate-qr-code-online-free", "Guide: how to make a QR code"],
    ],
  },

  "json-formatter": {
    intro:
      "JSON that arrives on one long line is almost impossible to read, and one missing comma can stop an application from loading it. A formatter indents the data so the structure is visible, and a validator points to what is wrong, which saves minutes of searching through brackets.",
    steps: [
      "Paste your JSON into the input area.",
      "Choose to format it for reading, or to minify it for sending.",
      "If there is an error, read the message and fix the place it points to.",
      "Copy the result back into your code, request body or configuration file.",
    ],
    tips: [
      "Keys and strings must use double quotes. Single quotes are valid in JavaScript but not in JSON.",
      "A trailing comma after the last item is a very common reason for errors.",
      "Comments are not allowed in standard JSON. Remove them before validating.",
      "Do not paste secrets such as passwords or tokens into any online tool you do not control.",
    ],
    faqs: [
      { q: "What is the difference between formatting and minifying?", a: "Formatting adds line breaks and indentation for people to read. Minifying removes them to make the file smaller." },
      { q: "Why is my JSON invalid?", a: "The most common causes are trailing commas, single quotes, unquoted keys, a missing bracket or an unescaped quote inside a string." },
      { q: "Does formatting change my data?", a: "Formatting only changes whitespace. The keys and values stay as they were." },
      { q: "Can it handle large files?", a: "It works in your browser, so very large files depend on your device's memory. For huge files a command line tool is a better fit." },
    ],
    links: [
      ["/base64-tool", "Base64 Encoder and Decoder"],
      ["/regex-tester", "Regex Tester"],
      ["/metatag-generator", "Meta Tag Generator"],
      ["/blog/json-formatter-validator-online-free", "Guide: format and fix JSON"],
    ],
  },

  "password-gen": {
    intro:
      "Most account break-ins start with a password that is short, reused or easy to guess. A generator removes the guesswork by building a random password of a length you choose, which is far harder to crack than a word with a number added at the end.",
    steps: [
      "Choose a length. Longer is stronger, and 14 or more characters is a sensible starting point.",
      "Select the character types the website accepts: letters, numbers and symbols.",
      "Generate the password and copy it straight into the sign-up form.",
      "Store it in a password manager so you never need to remember it.",
    ],
    tips: [
      "Use a different password for every account, especially your email, because email can reset all the others.",
      "If a site limits symbols, make the password longer instead.",
      "Turn on two step verification where it is offered.",
      "Never send a password by chat or email. Change it if you have.",
    ],
    faqs: [
      { q: "How long should a password be?", a: "Length matters more than clever substitutions. A random password of 14 characters or more is a good choice for most accounts." },
      { q: "Should I change passwords often?", a: "Change one when you suspect it was exposed or when a service reports a breach, rather than on a fixed calendar." },
      { q: "What about passphrases?", a: "A long phrase of several unrelated words can also be strong and easier to type, but it should still be unique to each account." },
      { q: "Where should I save the password?", a: "Copy it into your own password manager. Do not keep it in a plain note or a screenshot." },
    ],
    links: [
      ["/qr-generator", "QR Code Generator"],
      ["/base64-tool", "Base64 Tool"],
      ["/text-to-slug", "Text to Slug"],
      ["/blog/how-to-create-strong-password-online", "Guide: strong passwords"],
    ],
  },

  "png-to-jpg": {
    intro:
      "PNG files are exact and support transparency, but they are often much larger than a JPG of the same picture. Converting PNG to JPG is the usual fix when a form asks for a JPG, when an email attachment is too large, or when you want a photo or screenshot to load faster.",
    steps: [
      "Add your PNG files to the converter.",
      "If the picture has a transparent background, choose the colour that should replace it. White suits most documents.",
      "Set the quality. A higher value keeps more detail and gives a larger file.",
      "Download the JPG files and check them before you upload.",
    ],
    tips: [
      "JPG cannot be transparent. Keep the PNG if you need the transparency later, such as for a logo.",
      "Text and thin lines can look slightly rough at low quality, so use a high setting for screenshots.",
      "Do not convert back and forth. Each JPG save loses some detail.",
    ],
    faqs: [
      { q: "Does converting reduce quality?", a: "JPG compresses with some loss. At a high setting the difference is small for photos, but it can show on sharp text." },
      { q: "What happens to a transparent background?", a: "It is filled with a solid colour, because JPG has no way to store transparency." },
      { q: "Why is my JPG smaller than the PNG?", a: "JPG uses lossy compression suited to photographs, while PNG stores every pixel exactly." },
      { q: "Can I convert many files at once?", a: "Yes, add several files and download the results." },
    ],
    links: [
      ["/jfif-to-jpg", "JFIF to JPG"],
      ["/image-compressor", "Image Compressor"],
      ["/image-converter", "Image Converter"],
      ["/blog/convert-image-format-online-free", "Guide: convert image formats"],
    ],
  },

  "heic-to-jpg": {
    intro:
      "iPhones save photos as HEIC by default to keep them small. Windows, many websites and some printers cannot open them. Converting HEIC to JPG gives you a picture that opens and uploads almost anywhere.",
    steps: [
      "Copy your HEIC photos from the phone to your computer, or choose them directly from your device.",
      "Add them to the converter, one or several at a time.",
      "Pick the quality for the JPG output.",
      "Download the files and use them where HEIC was refused.",
    ],
    tips: [
      "If you only need to share a few photos, the phone can also be set to capture in the more compatible format instead.",
      "Keep the HEIC originals. They are usually smaller and carry the full detail.",
      "Converted files are usually larger, which is normal.",
    ],
    faqs: [
      { q: "What is a HEIC file?", a: "It is the image format Apple uses on recent iPhones and iPads, based on a modern compression standard." },
      { q: "Will the photo lose quality?", a: "A JPG at a high setting looks very close to the original, but JPG is a lossy format so keep the HEIC file too." },
      { q: "Can I convert a live photo?", a: "You get a still image from it." },
      { q: "Why is the JPG larger?", a: "HEIC compresses more efficiently than JPG, so the same picture takes more space as a JPG." },
    ],
    links: [
      ["/image-compressor", "Image Compressor"],
      ["/png-to-jpg", "PNG to JPG"],
      ["/image-converter", "Image Converter"],
      ["/blog/convert-heic-to-jpg-free-online", "Guide: HEIC to JPG"],
    ],
  },

  "text-to-pdf": {
    intro:
      "Plain text is easy to write but awkward to share, because layout changes from one device to another. A PDF locks the layout, so a letter, a set of notes or an essay looks the same for everyone who opens it. It is also a format most offices and portals accept.",
    steps: [
      "Type or paste your text into the editor.",
      "Check line breaks and paragraphs, so the page breaks fall where you want them.",
      "Create the PDF and open it once to review the pages.",
      "Save or share the file.",
    ],
    tips: [
      "Use a blank line between paragraphs so the document reads clearly.",
      "Keep a copy of the text. A PDF is harder to edit later.",
      "For a formal letter, add the date, the address and your name before you convert.",
    ],
    faqs: [
      { q: "Can I add images or tables?", a: "This tool is meant for text. For a layout with pictures, build the page in a word processor and export it." },
      { q: "Will special characters work?", a: "Common letters and punctuation work well. Check the result if your text uses an unusual script or symbols." },
      { q: "Is there a page limit?", a: "Long text simply runs onto more pages." },
      { q: "Can I edit the PDF afterwards?", a: "It is better to change the text here and create the PDF again." },
    ],
    links: [
      ["/word-counter", "Word Counter"],
      ["/case-converter", "Case Converter"],
      ["/image-to-text", "Image to Text"],
      ["/blog/convert-text-to-pdf-online-free", "Guide: text to PDF"],
    ],
  },

  "youtube-thumbnail": {
    intro:
      "A video thumbnail is the picture that appears before anyone presses play. People look for the thumbnail of a video for reference, for a design mockup, for a presentation or to check how a cover looks. This tool fetches the image sizes that are publicly available for a video.",
    steps: [
      "Copy the address of the YouTube video from your browser or the Share button.",
      "Paste it into the box.",
      "Choose the size you want from the available options.",
      "Download the image.",
    ],
    tips: [
      "Not every video has the highest size, so a lower size may be the best available.",
      "A thumbnail belongs to its creator. Use it for reference, commentary or with permission, and credit the source.",
      "For your own thumbnails, use a clear face or object, large readable text and strong contrast.",
    ],
    faqs: [
      { q: "Why is the biggest size missing?", a: "Older or smaller uploads may not have a maximum resolution version." },
      { q: "Can I download thumbnails of private videos?", a: "No. Only videos that are public can be fetched." },
      { q: "Can I reuse any thumbnail I download?", a: "Not freely. The image is the creator's work, so get permission before you republish it." },
      { q: "What size should my own thumbnail be?", a: "A 16:9 image such as 1280 by 720 pixels is the usual choice." },
    ],
    links: [
      ["/image-resizer", "Image Resizer"],
      ["/image-compressor", "Image Compressor"],
      ["/image-cropper", "Image Cropper"],
      ["/blog/download-youtube-thumbnail-hd-free", "Guide: YouTube thumbnails"],
    ],
  },

  "rotate-flip-image": {
    intro:
      "Phone photos sometimes open sideways, scanned documents arrive upside down, and selfies appear mirrored. Rotating and flipping fixes the orientation in a couple of clicks, without opening a photo editor.",
    steps: [
      "Add the picture you want to fix.",
      "Choose a rotation of 90, 180 or 270 degrees, or flip it horizontally or vertically.",
      "Check the preview to confirm it looks the right way up.",
      "Download the corrected image.",
    ],
    tips: [
      "A horizontal flip mirrors the picture, like a reflection. Text will read backwards unless the original was mirrored.",
      "A slightly crooked scan needs a small angle, which is different from a 90 degree turn.",
      "After rotating, crop away any empty edges with the Image Cropper.",
    ],
    faqs: [
      { q: "What is the difference between rotating and flipping?", a: "Rotating turns the whole picture around its centre. Flipping mirrors it along one axis." },
      { q: "Will rotating reduce quality?", a: "A 90 degree turn does not need to change the pixels, but re-saving a JPG can add slight compression." },
      { q: "Why do some photos open sideways?", a: "The camera stores an orientation note, and not every program reads it." },
      { q: "Can I rotate several pictures at once?", a: "Do each picture in turn so you can check the direction of each one." },
    ],
    links: [
      ["/image-cropper", "Image Cropper"],
      ["/image-resizer", "Image Resizer"],
      ["/add-watermark", "Add Watermark"],
      ["/blog/rotate-flip-image-online-free", "Guide: rotate and flip images"],
    ],
  },

  "unit-converter": {
    intro:
      "Units differ between countries, recipes, shipping labels and technical sheets. A converter saves you from remembering factors such as how many pounds are in a kilogram, and from small mistakes that matter when you cook, travel, build or ship something.",
    steps: [
      "Choose the kind of unit, such as length, weight, temperature or volume.",
      "Enter the value and pick the unit you are converting from.",
      "Pick the unit you want, and read the result.",
      "Round sensibly for your purpose. A recipe does not need ten decimal places.",
    ],
    tips: [
      "Temperature does not convert by a simple multiplier, because the scales start at different points.",
      "Check whether a gallon or a ton means the US, the UK or the metric version.",
      "Use the same unit for every number before you do any further sums.",
    ],
    faqs: [
      { q: "Why are US and UK gallons different?", a: "They are separate historical units. A UK gallon is larger than a US gallon." },
      { q: "How do I convert Celsius to Fahrenheit?", a: "Multiply by 9, divide by 5 and add 32. The converter does it for you." },
      { q: "How many decimal places should I keep?", a: "Only as many as your task needs. Cooking and shopping need few, engineering needs more." },
      { q: "Can I convert currencies here?", a: "No, use the Currency Converter, because exchange rates change." },
    ],
    links: [
      ["/percentage-calculator", "Percentage Calculator"],
      ["/currency-converter", "Currency Converter"],
      ["/age-calculator", "Age Calculator"],
      ["/blog/free-online-unit-converter-guide", "Guide: unit conversion"],
    ],
  },

  "webp-to-jpg": {
    intro:
      "WebP is made to keep web pages light, but many forms, older programs and printers still refuse it. Converting a WebP picture to JPG gives you a file that opens and uploads almost anywhere.",
    steps: [
      "Add one WebP file or a batch.",
      "Set the JPG quality. A higher setting keeps more detail.",
      "Choose a background colour if the picture has transparent areas.",
      "Download the files, one by one or as a ZIP.",
    ],
    tips: [
      "Keep the original WebP. It is usually smaller than the JPG you make from it.",
      "Animated WebP files give one still frame.",
      "If the transparency matters, convert to PNG instead.",
    ],
    faqs: [
      { q: "Why is the JPG bigger than the WebP?", a: "WebP stores the same picture more compactly." },
      { q: "Will quality be lost?", a: "JPG is lossy, so there is a small loss, which is usually hard to see at a high setting." },
      { q: "What happens to transparency?", a: "It is replaced by a solid colour, because JPG cannot be transparent." },
      { q: "Can I convert in bulk?", a: "Yes, add several files together." },
    ],
    links: [
      ["/webp-to-png", "WebP to PNG"],
      ["/avif-to-jpg", "AVIF to JPG"],
      ["/jpg-to-webp", "JPG to WebP"],
      ["/blog/webp-avif-to-jpg-png-guide", "Guide: WebP and AVIF"],
    ],
  },

  "webp-to-png": {
    intro:
      "PNG keeps every pixel exactly and supports transparent backgrounds, which makes it the better target when you convert a WebP logo, sticker or graphic. It is also widely accepted by design programs and document editors.",
    steps: [
      "Add your WebP images.",
      "Start the conversion. There is no quality setting to tune, because PNG is lossless.",
      "Check that the transparent areas still look right on your intended background.",
      "Download the PNG files.",
    ],
    tips: [
      "A PNG made from a photographic WebP can be much larger. For photos, JPG is usually the better choice.",
      "Converting to PNG will not restore detail that was already lost when the WebP was made.",
      "Use the Image Compressor afterwards if the PNG is too large for a limit.",
    ],
    faqs: [
      { q: "Does PNG keep transparency?", a: "Yes, transparent parts of the picture are kept." },
      { q: "Why is my PNG so large?", a: "PNG stores pixels without lossy compression, so photographs take more space." },
      { q: "Is the conversion lossless?", a: "Writing a PNG adds no loss, but the WebP may already have been compressed with loss." },
      { q: "Can I convert animations?", a: "You will get a still frame." },
    ],
    links: [
      ["/webp-to-jpg", "WebP to JPG"],
      ["/image-compressor", "Image Compressor"],
      ["/background-remover", "Background Remover"],
      ["/blog/webp-avif-to-jpg-png-guide", "Guide: WebP and AVIF"],
    ],
  },

  "jpg-to-webp": {
    intro:
      "WebP files are usually smaller than JPG files at similar visual quality, so converting your own site's pictures can make pages load lighter. This is mostly useful if you run a website, blog or online shop and care about image weight.",
    steps: [
      "Add your JPG images.",
      "Choose a quality. Try a value in the upper range and compare the look with the original.",
      "Convert and download the WebP files.",
      "Upload them to your site, and keep the JPG as a backup for places that do not accept WebP.",
    ],
    tips: [
      "Resize large pictures to the size they are shown at before converting.",
      "Test one page after the switch to be sure your platform displays WebP correctly.",
      "Do not use WebP for files you will send to someone who might not be able to open it.",
    ],
    faqs: [
      { q: "Is WebP always smaller?", a: "Often, but not always. Compare the file sizes of your own pictures." },
      { q: "Do all browsers support WebP?", a: "Current mainstream browsers do. Very old software may not." },
      { q: "Does converting improve quality?", a: "No. It can reduce size, but it cannot add detail." },
      { q: "Will WebP improve my search ranking?", a: "Lighter images help pages load faster for visitors, but they do not guarantee a ranking." },
    ],
    links: [
      ["/image-compressor", "Image Compressor"],
      ["/image-resizer", "Image Resizer"],
      ["/webp-to-jpg", "WebP to JPG"],
      ["/blog/webp-avif-to-jpg-png-guide", "Guide: WebP and AVIF"],
    ],
  },

  "avif-to-jpg": {
    intro:
      "AVIF is a newer image format that can give very small files, but many programs, upload forms and older devices cannot open it yet. Converting AVIF to JPG gives you a picture that works everywhere.",
    steps: [
      "Add your AVIF images.",
      "Choose a JPG quality and a background colour for any transparent parts.",
      "Convert the files.",
      "Download the JPG copies and use them in your form, document or message.",
    ],
    tips: [
      "Expect the JPG to be larger than the AVIF. That is normal.",
      "Keep the AVIF original if the picture is for your own website.",
      "If you need transparency, choose PNG as the target format in the Image Converter instead.",
    ],
    faqs: [
      { q: "Why will my computer not open an AVIF file?", a: "Some older programs and operating system versions do not include support for it." },
      { q: "Is JPG better than AVIF?", a: "JPG is more compatible. AVIF is often smaller for the same look." },
      { q: "Will quality drop?", a: "A little, since JPG is lossy, but at a high setting it is rarely noticeable." },
      { q: "Can I convert many files?", a: "Yes, add them together." },
    ],
    links: [
      ["/webp-to-jpg", "WebP to JPG"],
      ["/image-converter", "Image Converter"],
      ["/image-compressor", "Image Compressor"],
      ["/blog/webp-avif-to-jpg-png-guide", "Guide: WebP and AVIF"],
    ],
  },
};
