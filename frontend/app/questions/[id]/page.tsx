import Link from "next/link";
import Answer from "@/components/Answer/Answer";

export default async function QuestionPage({
  params,
}: PageProps<"/questions/[id]">) {
  const { id } = await params;

  return (
    <main>
      <Link href="/questions">← До списку</Link>
      <Answer questionId={id} />
    </main>
  );
}
