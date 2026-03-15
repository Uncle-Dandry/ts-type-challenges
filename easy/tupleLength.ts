/* _____________ Your Code Here _____________ */
type TupleLength<Tuple extends readonly any[]> = Tuple['length'];

/* _____________ Test Cases _____________ */
const tesla = ['tesla', 'model 3', 'model X', 'model Y'] as const;
const spaceX = [
  'FALCON 9',
  'FALCON HEAVY',
  'DRAGON',
  'STARSHIP',
  'HUMAN SPACEFLIGHT',
] as const;

type cases = [
  Expect<Equal<TupleLength<typeof tesla>, 4>>,
  Expect<Equal<TupleLength<typeof spaceX>, 5>>,
];
