export interface Word {
  _id: string;
  word: string;
  transcription: string;
  translation: string;
}

export type NewWord = Omit<Word, "_id">;
