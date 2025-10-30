import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight } from "lucide-react"

export function NewsArticles() {
  const articles = [
    {
      id: 1,
      title: "ITERA Raih Peringkat 1 Kompetisi Robotika Nasional 2024",
      excerpt:
        "Tim robotika ITERA yang terdiri dari mahasiswa Teknik Elektro dan Informatika berhasil meraih juara pertama dalam kompetisi robotika tingkat nasional. Robot yang mereka kembangkan mampu melakukan misi penyelamatan dengan teknologi AI terdepan.",
      content:
        "Prestasi membanggakan kembali diraih oleh Institut Teknologi Sumatera (ITERA) melalui tim robotika yang berhasil meraih juara pertama dalam Kompetisi Robotika Nasional 2024. Tim yang beranggotakan 5 mahasiswa dari Program Studi Teknik Elektro dan Teknik Informatika ini berhasil mengalahkan 50 tim dari berbagai universitas terkemuka di Indonesia.",
      date: "15 Maret 2024",
      author: "Tim Humas ITERA",
      category: "Prestasi",
      image: "/robotics-competition-students-with-trophy-and-robo.jpg",
    },
    {
      id: 2,
      title: "Kerjasama Internasional dengan Universitas Teknologi Malaysia",
      excerpt:
        "ITERA menandatangani MoU dengan UTM untuk program pertukaran mahasiswa dan penelitian bersama dalam bidang teknologi berkelanjutan dan energi terbarukan.",
      content:
        "Institut Teknologi Sumatera (ITERA) memperkuat jaringan kerjasama internasionalnya dengan menandatangani Memorandum of Understanding (MoU) bersama Universiti Teknologi Malaysia (UTM). Penandatanganan yang dilakukan oleh Rektor ITERA dan Vice-Chancellor UTM ini mencakup program pertukaran mahasiswa, pertukaran dosen, dan penelitian bersama.",
      date: "10 Maret 2024",
      author: "Dr. Ahmad Fauzi",
      category: "Kerjasama",
      image: "/university-partnership-signing-ceremony-officials.jpg",
    },
    {
      id: 3,
      title: "Peluncuran Program Beasiswa Prestasi 2024",
      excerpt:
        "ITERA membuka program beasiswa prestasi untuk mahasiswa berprestasi dengan total dana 2 miliar rupiah, mencakup beasiswa akademik dan non-akademik.",
      content:
        "Institut Teknologi Sumatera (ITERA) meluncurkan Program Beasiswa Prestasi 2024 dengan total alokasi dana sebesar 2 miliar rupiah. Program ini ditujukan untuk mendukung mahasiswa berprestasi baik di bidang akademik maupun non-akademik agar dapat menyelesaikan studi dengan optimal.",
      date: "5 Maret 2024",
      author: "Bagian Kemahasiswaan",
      category: "Beasiswa",
      image: "/scholarship-announcement-ceremony-students-graduat.jpg",
    },
    {
      id: 4,
      title: "Penelitian Dosen ITERA Tentang Energi Terbarukan Dipublikasi di Jurnal Internasional",
      excerpt:
        "Tim peneliti ITERA berhasil mempublikasikan hasil penelitian tentang optimalisasi panel surya di jurnal internasional bereputasi tinggi.",
      content:
        'Tim peneliti dari Fakultas Teknik Elektro ITERA berhasil mempublikasikan hasil penelitiannya tentang "Optimalisasi Efisiensi Panel Surya dengan Teknologi Nano-coating" di jurnal internasional IEEE Transactions on Sustainable Energy. Penelitian ini merupakan hasil kolaborasi dengan beberapa universitas di Asia Tenggara.',
      date: "28 Februari 2024",
      author: "Prof. Dr. Siti Nurhaliza",
      category: "Penelitian",
      image: "/solar-panel-research-laboratory-scientists.jpg",
    },
    {
      id: 5,
      title: "ITERA Gelar Seminar Nasional Teknologi Berkelanjutan 2024",
      excerpt:
        'Seminar nasional dengan tema "Teknologi Berkelanjutan untuk Indonesia Maju" dihadiri oleh 500 peserta dari berbagai kalangan.',
      content:
        'Institut Teknologi Sumatera (ITERA) menyelenggarakan Seminar Nasional Teknologi Berkelanjutan 2024 dengan tema "Teknologi Berkelanjutan untuk Indonesia Maju". Acara yang diselenggarakan secara hybrid ini dihadiri oleh 500 peserta yang terdiri dari akademisi, praktisi industri, dan mahasiswa.',
      date: "20 Februari 2024",
      author: "Panitia Seminar Nasional",
      category: "Acara",
      image: "/national-seminar-conference-hall-speakers-audience.jpg",
    },
    {
      id: 6,
      title: "Mahasiswa ITERA Juara Hackathon Smart City Indonesia 2024",
      excerpt:
        "Tim mahasiswa ITERA meraih juara pertama dalam kompetisi Hackathon Smart City dengan solusi inovatif untuk transportasi pintar.",
      content:
        'Prestasi membanggakan kembali ditorehkan mahasiswa ITERA dalam ajang Hackathon Smart City Indonesia 2024. Tim "ITERA Innovators" yang beranggotakan 4 mahasiswa dari berbagai program studi berhasil meraih juara pertama dengan mengembangkan aplikasi transportasi pintar berbasis IoT dan AI.',
      date: "15 Februari 2024",
      author: "Tim Kemahasiswaan",
      category: "Prestasi",
      image: "/hackathon-competition-students-coding-smart-city.jpg",
    },
  ]

  const categories = ["Semua", "Prestasi", "Kerjasama", "Penelitian", "Beasiswa", "Acara"]

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={category === "Semua" ? "default" : "secondary"}
            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid gap-8">
        {articles.map((article) => (
          <article key={article.id}>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <div className="grid md:grid-cols-3 gap-6">
                <CardHeader className="p-0 md:col-span-1">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-64 md:h-full object-cover rounded-l-lg"
                  />
                </CardHeader>
                <CardContent className="p-6 md:col-span-2">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {article.date}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {article.author}
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-3 text-balance">{article.title}</h2>

                  <p className="text-muted-foreground mb-4 text-pretty">{article.excerpt}</p>

                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{article.content}</p>
                    <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                      Baca Artikel Lengkap
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </article>
        ))}
      </div>
    </div>
  )
}
