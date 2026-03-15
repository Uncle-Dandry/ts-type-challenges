/* _____________ Your Code Here _____________ */
type Concat<FirstTuple extends any[], SecondTuple extends any[]> =
  [...FirstTuple, ...SecondTuple];
 
/* _____________ Test Cases _____________ */
type cases = [
  Expect<Equal<Concat<[], []>, []>>,
  Expect<Equal<Concat<[], [1]>, [1]>>,
  Expect<Equal<Concat<[1, 2], [3, 4]>, [1, 2, 3, 4]>>,
  Expect<
    Equal<
      Concat<['1', 2, '3'], [false, boolean, '4']>,
      ['1', 2, '3', false, boolean, '4']
    >
  >
];
