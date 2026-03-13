import Link from "next/link";
import { BedDouble, Bath, Car, ArrowLeft } from "lucide-react";
import { properties } from "@/data/properties";

export default async function PropertyDetailPage({ params }: any) {

  const { id } = await params;

  const property = properties.find(
    (item) => String(item.id) === String(id)
  );

  return (
    <div className="min-h-screen bg-slate-100 text-black">

      <div className="max-w-6xl mx-auto p-6">

        {/* tombol kembali */}
        <Link href="/" className="flex items-center gap-2 mb-6">
          <ArrowLeft size={18}/>
          Kembali
        </Link>

        {/* judul rumah */}
        <h1 className="text-3xl font-bold mb-2">
          {property?.title}
        </h1>

        <p className="mb-6">
          {property?.location}
        </p>

        {/* gambar rumah */}
        <img
          src={property?.image}
          className="w-full h-auto rounded-xl mb-8 shadow-lg"
          alt="rumah"
        />

        <div className="grid md:grid-cols-3 gap-6">

          {/* kiri - deskripsi */}
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
              Deskripsi Rumah
            </h2>

            <p className="mb-6">
              {property?.description}
            </p>

            {/* spesifikasi */}
            <div className="flex gap-8 mb-6">

              <div className="flex items-center gap-2">
                <BedDouble size={20}/>
                {property?.bedrooms} Kamar Tidur
              </div>

              <div className="flex items-center gap-2">
                <Bath size={20}/>
                {property?.bathrooms} Kamar Mandi
              </div>

            </div>

            {/* detail properti */}
            <h2 className="text-xl font-bold mb-4">
              Detail Properti
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="font-semibold">Luas Tanah</p>
                <p>{property?.landSize}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="font-semibold">Luas Bangunan</p>
                <p>{property?.buildingSize}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="font-semibold">Tahun Dibangun</p>
                <p>{property?.yearBuilt}</p>
              </div>

            </div>

          </div>

          {/* kanan - harga */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">

            <h2 className="text-xl font-bold mb-2">
              Harga
            </h2>

            <p className="text-3xl font-bold mb-4">
           {property?.price.toLocaleString("ms-MY", {
          style: "currency",
          currency: "MYR"
                                           })}
          </p>

            <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800">
              Booking Rumah
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}