"use client";

import { Formik, Form, Field, type FormikHelpers } from "formik";
import { useRouter } from "next/navigation";

interface WordFormValues {
  word: string;
  transcription: string;
  translation: string;
}

const initialValues: WordFormValues = {
  word: "",
  transcription: "",
  translation: "",
};

export default function WordForm() {
  const router = useRouter();

  const handleSubmit = async (
    values: WordFormValues,
    { resetForm, setStatus }: FormikHelpers<WordFormValues>,
  ) => {
    setStatus(undefined);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/words`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Request failed");

      const saved = await res.json();
      if (saved.length === 0) throw new Error("Nothing saved");

      resetForm();
      router.refresh();
    } catch {
      setStatus("Не вдалося додати.");
    }
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ isSubmitting, status }) => (
        <Form>
          <label>
            Word
            <Field name="word" lang="en" required />
          </label>
          <label>
            Transcription
            <Field name="transcription" />
          </label>
          <label>
            Translation
            <Field name="translation" required />
          </label>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Додаю..." : "Додати"}
          </button>
          {status && <p role="alert">{status}</p>}
        </Form>
      )}
    </Formik>
  );
}
