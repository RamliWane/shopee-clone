
import Navbar from "@/components/layout/Navbar";
import CardProduct from "@/components/ui/CardProduct";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 justify-center bg-zinc-50 font-sans">
      <Navbar />
      <div className="flex flex-col justify-center text-black flex-1">
        <div className="flex justify-center py-4">
          <h1 className="text-2xl font-mono">Rekomendasi</h1>
        </div>
        <div className="mx-auto px-4 sm:px-6 lg:px-1 mt-3">
                <CardProduct />
            </div>
            <div className="flex justify-center mt-6">
                <button className="px-8 py-3 bg-white hover:shadow-xl border border-gray-300 text-black text-sm font-medium rounded-full transition-colors">
                    Lainnya
                </button>
            </div>
      </div>
    </div>
  );
}
