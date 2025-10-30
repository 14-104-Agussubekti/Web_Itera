import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsArticles } from "@/components/news-articles"

export default function BeritaPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen py-16">
        <div className="container mx-auto px-4">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4">Berita ITERA</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dapatkan informasi terkini seputar kegiatan akademik, penelitian, dan pengabdian masyarakat di Institut
              Teknologi Sumatera
            </p>
          </header>
          <NewsArticles />
        </div>
      </main>
      <Footer />
    </>
  )
}
