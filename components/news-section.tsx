import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

export function NewsSection() {
  const news = [
    {
      id: 1,
      title: "ITERA Raih Peringkat 1 Kompetisi Robotika Nasional 2024",
      excerpt:
        "Tim robotika ITERA berhasil meraih juara pertama dalam kompetisi robotika tingkat nasional dengan inovasi robot penyelamat.",
      date: "15 Maret 2024",
      image: "/robotics-competition-students-with-trophy.jpg",
    },
    {
      id: 2,
      title: "Kerjasama Internasional dengan Universitas Teknologi Malaysia",
      excerpt: "ITERA menandatangani MoU dengan UTM untuk program pertukaran mahasiswa dan penelitian bersama.",
      date: "10 Maret 2024",
      image: "/university-partnership-signing.png",
    },
    {
      id: 3,
      title: "Peluncuran Program Beasiswa Prestasi 2024",
      excerpt: "ITERA membuka program beasiswa prestasi untuk mahasiswa berprestasi dengan total dana 2 miliar rupiah.",
      date: "5 Maret 2024",
      image: "/scholarship-announcement-ceremony-students.jpg",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Berita Terkini</h2>
            <p className="text-lg text-muted-foreground">Ikuti perkembangan terbaru dari ITERA</p>
          </div>
          <Link href="/berita">
            <Button variant="outline">
              Lihat Semua Berita
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <article key={item.id}>
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full">
                <CardHeader className="p-0">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4 mr-2" />
                    {item.date}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-balance">{item.title}</h3>
                  <p className="text-muted-foreground mb-4 text-pretty">{item.excerpt}</p>
                  <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                    Baca Selengkapnya
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
