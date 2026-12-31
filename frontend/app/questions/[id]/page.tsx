import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Answer from "@/components/Answer/Answer";
import { getQuestion } from "@/lib/api/serverApi";
import { TOPICS } from "@/lib/topics";
import SpeakSelection from "@/components/SelectionToolbar/SelectionToolbar";

export async function generateMetadata({
  params,
}: PageProps<"/questions/[id]">): Promise<Metadata> {
  const { id } = await params;
  const question = await getQuestion(id);

  if (!question) return { title: "Питання не знайдено" };

  const topic = TOPICS.find(({ value }) => value === question.topic);

  return {
    title: question.text,
    description: `Питання зі співбесіди: ${topic?.label ?? "веброзробка"}.`,
  };
}

export default async function QuestionPage({
  params,
}: PageProps<"/questions/[id]">) {
  const { id } = await params;

  const question = await getQuestion(id);
  if (!question) notFound();

  const topic = TOPICS.find(({ value }) => value === question.topic);

  return (
    <main>
      <Link href={`/questions?topic=${question.topic}`}>
        ← {topic?.label ?? "До списку"}
      </Link>
      <Answer questionId={id} />
      <SpeakSelection />
    </main>
  );
}
