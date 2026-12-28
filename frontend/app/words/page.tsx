import { connection } from "next/server";
import WordForm from "@/components/WordForm/WordForm";
import WordTable from "@/components/WordTable/WordTable";
import { getWords } from "@/lib/api/serverApi";

export default async function Home() {
  await connection();
  const words = await getWords();

  return (
    <main>
      <WordForm />
      <WordTable words={words} />
    </main>
  );
}
