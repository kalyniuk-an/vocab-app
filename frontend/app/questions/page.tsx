import QuestionList from "@/components/QuestionList/QuestionList";
import TopicFilter from "@/components/TopicFilter/TopicFilter";
import { getQuestions } from "@/lib/api/serverApi";
import { TOPICS } from "@/lib/topics";

export default async function QuestionsPage({
  searchParams,
}: PageProps<"/questions">) {
  const { topic } = await searchParams;
  const activeTopic = TOPICS.find(({ value }) => value === topic)?.value;
  const questions = await getQuestions(activeTopic);

  return (
    <main>
      <TopicFilter activeTopic={activeTopic} />
      <QuestionList questions={questions} />
    </main>
  );
}
