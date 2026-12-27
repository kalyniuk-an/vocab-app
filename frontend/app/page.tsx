import type { Word } from "@/types/word";
import SpeakButton from "@/components/SpeakButton/SpeakButton";
import WordForm from "@/components/WordForm/WordForm";

const getWords = async (): Promise<Word[]> => {
  const res = await fetch(`${process.env.API_URL}/words`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to load words");
  return res.json();
};

export default async function Home() {
  const words = await getWords();

  return (
    <>
      <WordForm />
      <table>
        <thead>
          <tr>
            <th>Слово</th>
            <th>Транскрипція</th>
            <th>Переклад</th>
          </tr>
        </thead>
        <tbody>
          {words.map((item) => (
            <tr key={item._id}>
              <td>
                <span>{item.word}</span>
                <SpeakButton text={item.word} />
              </td>
              <td>{item.transcription}</td>
              <td>{item.translation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
