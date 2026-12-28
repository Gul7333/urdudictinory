// app/page.tsx
import Link from "next/link";
import FullCard from "@/components/card";
import { dictionaryData } from "@/db";
import MiniCard from "@/components/MiniCard";
import HomeHeader from "@/components/HomeHeader";

export default function Home() {
  const perPage = 40;
  const start = 0;
  const end = perPage;
  const page = 1;

  const items = dictionaryData.slice(start, end);
  const hasNext = end < dictionaryData.length;

  return (
    <>
   
      <h1
        style={{
          fontSize: "1.5rem",
          textAlign: "center",
        }}
      >
        اردو زبان کی سب سے بڑی لغت (ڈکشنری) پر آپ کو خوش آمدید
        <br />
        welcome to the Fastest Urdu to Urdu Dictionary Online
      </h1>
      <p style={{ direction: "ltr" }} className="px-2 mt-3">
        Here you can find thousands of Urdu words with their meanings,
        definitions, synonyms, and examples. Explore the rich vocabulary of the
        Urdu language and enhance your understanding of its nuances. Whether
        you're a student, researcher, or literature enthusiast, our
        comprehensive online Urdu dictionary is here to assist you in your
        linguistic journey.
      </p>

      <br />
      <p>
        اردو زبان کے ہزاروں الفاظ کے انگریزی معانی، تعریفات، مترادفات اور مثالوں
        کے ساتھ تلاش کریں۔ اردو زبان کے وسیع ذخیرۂ الفاظ کو دریافت کریں اور اس
        کی باریکیوں کو سمجھنے میں اپنی مہارت کو بڑھائیں۔ چاہے آپ طالب علم ہوں،
        محقق ہوں، یا ادب کے شوقین ہوں، ہماری جامع آن لائن اردو لغت آپ کی لسانی
        سفر میں مدد کرنے کے لیے یہاں موجود ہے۔
      </p>
      <section className="rtl font-urdu flex flex-col gap-4 px-2 max-w-4xl mx-auto mt-10">
        {items.map((item, index) => (
          <Link href={`/word/${encodeURIComponent(item[1])}`} key={index}>
            <MiniCard item={item} />
          </Link>
        ))}

        <div className="flex justify-between mt-10">
          <div /> {/* No previous on first page */}
          {hasNext && (
            <Link
              href={`/page/${page + 1}`}
              className="bg-blue-600 text-white mb-2 px-6 py-2 rounded-xl text-lg shadow hover:bg-blue-700 transition"
            >
              Next
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
