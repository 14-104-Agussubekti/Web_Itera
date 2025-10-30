import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"

export function AboutSection() {
  return (
    <section id="tentang" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Tentang ITERA</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Institut Teknologi Sumatera didirikan untuk menjadi pusat keunggulan pendidikan tinggi teknologi di wilayah
            Sumatera dan Indonesia bagian barat.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="p-8">
              <Target className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Misi</h3>
              <p className="text-muted-foreground">
                Menyelenggarakan pendidikan tinggi berkualitas dalam bidang sains, teknologi, dan rekayasa yang inovatif
                dan berkelanjutan.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-8">
              <Eye className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Visi</h3>
              <p className="text-muted-foreground">
                Menjadi perguruan tinggi teknologi terkemuka di Asia Tenggara yang menghasilkan lulusan berkarakter dan
                berdaya saing global.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-8">
              <Heart className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Nilai</h3>
              <p className="text-muted-foreground">
                Integritas, inovasi, kolaborasi, dan keberlanjutan dalam setiap aspek pendidikan dan penelitian.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Statistics Table */}
        <div className="bg-card rounded-lg p-8 shadow-sm">
          <h3 className="text-2xl font-bold text-center mb-8">Statistik ITERA</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Kategori</th>
                  <th className="text-center py-4 px-4 font-semibold">Jumlah</th>
                  <th className="text-left py-4 px-4 font-semibold">Keterangan</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Fakultas</td>
                  <td className="text-center py-4 px-4 font-semibold text-primary">6</td>
                  <td className="py-4 px-4 text-muted-foreground">Fakultas aktif</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Program Studi</td>
                  <td className="text-center py-4 px-4 font-semibold text-primary">24</td>
                  <td className="py-4 px-4 text-muted-foreground">S1, S2, dan S3</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Mahasiswa</td>
                  <td className="text-center py-4 px-4 font-semibold text-primary">15,247</td>
                  <td className="py-4 px-4 text-muted-foreground">Mahasiswa aktif</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4">Dosen</td>
                  <td className="text-center py-4 px-4 font-semibold text-primary">542</td>
                  <td className="py-4 px-4 text-muted-foreground">Dosen tetap dan kontrak</td>
                </tr>
                <tr>
                  <td className="py-4 px-4">Tenaga Kependidikan</td>
                  <td className="text-center py-4 px-4 font-semibold text-primary">298</td>
                  <td className="py-4 px-4 text-muted-foreground">Staff administrasi</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
