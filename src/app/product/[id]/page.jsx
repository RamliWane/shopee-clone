// app/product/[id]/page.jsx
import { defaultProducts } from "@/lib/api.js";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({ params }) {
    const {id} = await params
  const product = defaultProducts.find((item) => String(item.id) === id);

  if (!product) {
    notFound();
  }

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      
    </div>
  );
}