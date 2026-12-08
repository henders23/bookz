// Hand-written conversation openings for the bundled sample text (Meditations).
// They are used only when no API key is connected, so the sample shows what a real,
// text-specific opening looks like. Keys are chapter indexes; "p" is the paragraph index.
//
// Each one follows the same rules Sonnet is given: say where to look, point at something
// that caught the companion's attention and why, then hand the conversation over with an
// invitation rather than a test.

export const SAMPLE_ID = 'sample-meditations';

export const SAMPLE_OPENINGS = {
  1: [
    {
      p: 4,
      lens: 'structure',
      where: 'Read the fifth paragraph, the one that begins "Of my grandfather Verus".',
      notice: 'I find this a touching way to begin. Each sentence has the same shape: a person, then a quality he took from them. His grandfather and his mother are never described. We get what they left him and nothing else. Perhaps that is how he thinks of people: as what they taught him.',
      question: 'I\'d be curious what you make of someone who remembers people this way.',
    },
    {
      p: 12,
      lens: 'examples',
      where: 'Read the thirteenth paragraph, about Alexander the Platonic.',
      notice: 'This one makes me smile. Next to lessons about liberty and bearing pain, here is one about a single excuse: saying "I am not at leisure". It gets a paragraph to itself in an emperor\'s private notes, and I wonder if it was a fault he knew he had.',
      question: 'Does it seem out of place to you beside the grander lessons?',
    },
  ],
  2: [
    {
      p: 0,
      lens: 'themes',
      where: 'Read the first paragraph again.',
      notice: 'What strikes me is how much this sounds like a man telling himself off: "how long thou hast already put off these things". He never says what "these things" are, and the remedy he reaches for is to understand the world. That seems a curious cure for putting things off, unless perhaps the delay was never about tasks at all.',
      question: 'I\'d be interested to hear how that opening sounds to you.',
    },
    {
      p: 1,
      lens: 'themes',
      where: 'Read the second paragraph again, from "go about every action as thy last action".',
      notice: 'On a first read this sounds like a gloomy line about dying. What I like is what comes straight after it: a list of things to be free from, vanity and hypocrisy among them, and death is not on it. Perhaps it is less about gloom than about a test he is setting himself.',
      question: 'How does the line read to you with that list after it?',
    },
    {
      p: 6,
      lens: 'examples',
      where: 'Go to the seventh paragraph, where he brings in Theophrastus.',
      notice: 'He almost never argues a case, and here he does. Wrong done through lust is ranked worse than wrong done in anger, because the angry man was "first wronged" while the other "did of himself merely resolve". I wonder if that lets anger off rather lightly.',
      question: 'I\'d be curious whether the ranking seems fair to you.',
    },
    {
      p: 7,
      lens: 'structure',
      where: 'Read the eighth paragraph, from "And as for death".',
      notice: 'This is one of my favourite moments in the book. He begins fairly, with two cases, gods or no gods, as if death is nothing to fear either way. A few lines on, one case has simply gone: "But gods there be certainly". It could be that he could not quite bear to leave the question open.',
      question: 'Does that sudden certainty convince you, or does it sound like he is convincing himself?',
    },
    {
      p: 11,
      lens: 'themes',
      where: 'Read the twelfth paragraph, beginning "If thou shouldst live three thousand".',
      notice: 'The claim here is startling: the longest life and the shortest "come both to one effect", because nobody can lose the past or the future, only the present moment. I can follow each step and still not quite believe the conclusion. Perhaps the argument is meant to console more than to prove.',
      question: 'I\'d be interested to know whether it persuades you.',
    },
    {
      p: 14,
      lens: 'connections',
      where: 'Read the fifteenth paragraph, almost the end of the book.',
      notice: 'I think this is the most beautiful passage in the book. Life is "a point", "a stream", "a dream", "a smoke", and then he asks what is left and answers with one word, philosophy. What surprises me is that the philosophy he goes on to describe has nothing to do with books or study. It might mean something closer to a way of holding yourself.',
      question: 'How does his idea of philosophy compare with what you would have expected the word to mean?',
    },
  ],
  5: [
    {
      p: 0,
      lens: 'character',
      where: 'Read the first paragraph of The Fifth Book again.',
      notice: 'An emperor arguing with himself about getting out of bed, and he lets the lazy side speak: "O but this is pleasing", "But thou must have some rest". His answer is sparrows, ants, spiders and bees. I wonder if the lazy voice is the more human of the two.',
      question: 'I\'d be curious which side of the argument you find yourself on.',
    },
    {
      p: 6,
      lens: 'examples',
      where: 'Read the seventh paragraph, the Athenians\' prayer.',
      notice: 'He quotes a prayer for rain on "all the grounds and fields that belong to the Athenians" and calls it the right way to pray: not "every one for himself". Yet the prayer still stops at the edge of Athens. Perhaps that sits a little oddly with a writer who keeps talking about the whole universe.',
      question: 'Do you think the example helps his point, or quietly undercuts it?',
    },
  ],
};
