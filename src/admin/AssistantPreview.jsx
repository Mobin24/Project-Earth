import { AssistantMessage, VisitorMessage } from '../components/AssistantMessage';
import Plant from '../components/Plant';
import { useContent } from '../lib/content';

const box = 'mx-auto max-w-md space-y-4 px-5 py-12';

export function AnswerPreview() {
  const [faq] = useContent().faqs;
  return (
    <div className={box}>
      <VisitorMessage text={faq.question} />
      <AssistantMessage text={faq.answer} page={faq.page} />
      {faq.question_bn && <VisitorMessage text={faq.question_bn} />}
      {faq.answer_bn && <AssistantMessage text={faq.answer_bn} page={faq.page} bangla />}
    </div>
  );
}

export function AssistantPreview() {
  const { assistant } = useContent().pages;
  return (
    <div className={box}>
      <Plant className="h-24 w-auto" />
      <h2 className="text-2xl">{assistant.name}</h2>
      <AssistantMessage text={assistant.greeting} />
      {assistant.greeting_bn && <AssistantMessage text={assistant.greeting_bn} bangla />}
    </div>
  );
}
