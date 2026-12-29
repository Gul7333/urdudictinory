// import { urduToRoman } from "@/constants/constant";
import { type } from "os";
import React from "react";

function safeJsonParse<T>(
  value: string | any[] | null | undefined,
  fallback: T,
): T {
  try {
    if (Array.isArray(value)) return value as T;
    if (typeof value === "string") return JSON.parse(value);
    return fallback;
  } catch {
    return fallback;
  }
}

type props = {
  item: JsonData;

  nextWord: JsonData | null;

  previousWord: JsonData | null;
};

export default function FullCard({ item, nextWord, previousWord }: props) {
  const details = item[4];

  const meaningtitles: string[] = safeJsonParse(details.meaningstitles, []);
  const meaningdetails: string[] = safeJsonParse(details.meaningdetails, []);
  const noun: string[] = safeJsonParse(details.noun, []);
  const nountypes: string[] = safeJsonParse(details.nountypes, []);
  // const roman: string[] = safeJsonParse(details.roman, []);
  const english: string[] = safeJsonParse(details.english, []);
  const origin: string[] = safeJsonParse(details.origin, []);

  return (
    <article className="font-urdu text-right leading-loose px-4 py-6">
      <h1 className="text-3xl text-center font-bold">
        {`${item[1]} کے معنی ، مترادف ، اور مطلب | urdu word ${item[4].roman} meanings `}
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-300">
        {item[1]} کے معنی ، تشریح، مترادف اور تفصیل
        {item[3]}
      </p>

      <p className="text-center text-gray-600">{`
        ${item[1]} لفظ  بولنے کا صحیح طریقہ 
        ${details.spelling}
        `}</p>

      <section aria-labelledby="description">
        <h2
          id="description"
          className="text-xl text-blue-700 dark:bg-blue-400 font-bold mt-6"
        >
          تفصیلات
        </h2>
        <p>{item[3]}</p>
      </section>

      <section aria-labelledby="origin-of-word">
        <h2           className="text-xl text-blue-700 dark:bg-blue-400 font-bold mt-6"
 >
          {`
            ${item[1]} کا لفظ کہاں سے نکلا ہے
            `}
        </h2>

        {origin.map((item) => (
          <li  key={item}>
            {item}

          </li>
        ))}
      </section>

      {noun.length > 0 && (
        <section aria-labelledby="noun">
          <h2
            id="noun"
            className="text-xl text-blue-700  dark:text-blue-400 font-bold mt-4"
          >
            {item[1]} کونسا اسم ہے
          </h2>
          <p className="text-red-700">{noun.join(", ")}</p>
        </section>
      )}

      {nountypes.length > 0 && (
        <section aria-labelledby="nountypes">
          <h2
            id="nountypes"
            className="text-xl text-blue-700  dark:text-blue-400 font-bold mt-4"
          >
            اقسام اسم
          </h2>
          <ul
            className="list-disc pr-5 text-blue-600  dark:text-blue-500 text-right "
            dir="rtl"
          >
            {nountypes.map((type, idx) => (
              <li key={idx}>{type}</li>
            ))}
          </ul>
        </section>
      )}

      {meaningtitles.length > 0 && (
        <section aria-labelledby="meanings">
          <h2
            id="meanings"
            className="text-xl text-blue-700  dark:text-blue-400 font-bold mt-4"
          >
            {item[1]} کے معنی
          </h2>
          {meaningtitles.map((title, idx) => (
            <div key={idx} className="mb-2">
              <span className="text-red-600 dark:text-red-400 block font-semibold">
                {title}
              </span>
              <p>{meaningdetails[idx]}</p>
            </div>
          ))}
        </section>
      )}

      {Array.isArray(details.alternatives) &&
        details.alternatives.length > 0 && (
          <section aria-labelledby="alternatives">
            <h2
              id="alternatives"
              className="text-xl text-blue-700 dark:text-blue-400 font-bold mt-4"
            >
              {item[1]} کے مترادف
            </h2>
            <p>{details.alternatives.join(", ")}</p>
            <p>{details?.alternative?.join(", ")}</p>
          </section>
        )}

      {Array.isArray(details.compounds) && details.compounds.length > 0 && (
        <section aria-labelledby="compounds">
          <h2
            id="compounds"
            className="text-xl text-blue-700 dark:text-blue-400 font-bold mt-4"
          >
            {item[1]} کے جملے اور مرکبات
          </h2>
          {details.compounds.map((word: string) => (
            <a
              style={{
                display: "block",
                color: "blueviolet",
                fontSize: "1.1rem",
              }}
              key={word}
              href={`/word/${encodeURIComponent(word)}`}
            >
              {word}
            </a>
          ))}

          {/* <p>{details.compounds.join(", ")}</p> */}
        </section>
      )}

      {details.english && (
        <section aria-labelledby="english">
          <h2
            dir="ltr"
            id="english"
            className="text-xl text-blue-700 dark:bg-blue-400 font-bold mt-4"
          >
            {`${item[1]} or ${item[4].roman} english Translation`}
          </h2>
          <p dir="ltr">{english.join(", ")}</p>
        </section>
      )}

      {Array.isArray(details.poetry) && details.poetry.length > 0 && (
        <section aria-labelledby="poetry">
          <h2
            id="poetry"
            className="text-xl text-blue-700 dark:text-blue-400 font-bold mt-4"
          >
            شاعری
          </h2>
          <ul className="list-disc pr-5">
            {details.poetry.map((line, idx) => (
              <li key={idx}>
                {line.split(/<br\s*\/?>/).map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </li>
            ))}
          </ul>
        </section>
      )}

      {Array.isArray(details.idioms) && details.idioms.length > 0 && (
        <section aria-labelledby="idioms">
          <h2
            id="idioms"
            className="text-xl text-blue-700 dark:text-blue-400 font-bold mt-4"
          >
            محاورات
          </h2>
          <ul className="list-disc pr-5">
            {details.idioms.map((idiom, idx) => (
              <li key={idx}>{idiom}</li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="Next and Previous word">
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            // width: 400,
          }}
        >
          {previousWord && (
            <a
              href={`/word/${encodeURIComponent(previousWord?.[1])}`}
              style={{
                padding: "10px 20px",
                backgroundColor: "#C8BBAA",
                borderRadius: 12,
              }}
            >
              {previousWord[1]}
            </a>
          )}
          {nextWord && (
            <a
              href={`/word/${encodeURIComponent(nextWord?.[1])}`}
              style={{
                padding: "10px 20px",
                backgroundColor: "#C8BBAA",
                borderRadius: 12,
              }}
            >
              {nextWord[1]}
            </a>
          )}
        </div>
      </section>
    </article>
  );
}
