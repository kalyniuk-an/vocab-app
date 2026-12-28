import type { Word } from "@/types/word";
import SpeakButton from "@/components/SpeakButton/SpeakButton";
import css from "./WordTable.module.css";

interface WordTableProps {
  words: Word[];
}

export default function WordTable({ words }: WordTableProps) {
  if (words.length === 0) return <p>Слів поки немає</p>;

  return (
    <div className={css.wrapper}>
      <table className={css.table}>
        <thead>
          <tr>
            <th scope="col">Слово</th>
            <th scope="col">Транскрипція</th>
            <th scope="col">Переклад</th>
          </tr>
        </thead>
        <tbody>
          {words.map(({ _id, word, transcription, translation }) => (
            <tr key={_id}>
              <td>
                <span lang="en">{word}</span> <SpeakButton text={word} />
              </td>
              <td>{transcription}</td>
              <td>{translation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
