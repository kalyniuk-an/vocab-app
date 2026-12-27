import QuestionList from "@/components/QuestionList/QuestionList";

export default async function QuestionsPage({
  searchParams,
}: PageProps<"/questions">) {
  const { topic } = await searchParams;

  return (
    <main>
      <QuestionList topic={topic} />
    </main>
  );
}
