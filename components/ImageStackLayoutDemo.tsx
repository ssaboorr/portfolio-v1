import ImageStackLayout from "./ImageStackLayout"

export default function ImageStackLayoutDemo() {
  return (
    <div className="w-full px-6 py-12 space-y-16">
      {/* Default Layout - Left/Right Images */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Default Layout</h2>
        <ImageStackLayout
          leftImageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
          leftImageAlt="Full Stack Developer Portrait"
          rightImageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
          rightImageAlt="Full Stack Developer Portrait"
          leftImageLabel="Full Stack Developer"
          rightImageLabel="Portfolio"
          className="max-w-7xl mx-auto"
        />
      </div>

      {/* Center Image Layout */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Center Image Layout</h2>
        <ImageStackLayout
          leftImageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
          leftImageAlt="Full Stack Developer Portrait"
          rightImageSrc="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_C105AF253974-1-zU5lWnLuepHZXmPsMDlXszNZyrrZOJ.jpeg"
          rightImageAlt="Full Stack Developer Portrait"
          leftImageLabel="Full Stack Developer"
          rightImageLabel="Portfolio"
          imagePosition="center"
          className="max-w-7xl mx-auto"
        />
      </div>
    </div>
  )
}
