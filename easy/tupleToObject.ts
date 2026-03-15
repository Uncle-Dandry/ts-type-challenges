/* _____________ Your Code Here _____________ */
type TupleToObject<Tuple extends readonly any[]> = {
  [Property in Tuple[number]]: Property
};
 
/* _____________ Test Cases _____________ */
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const;
 
type cases = [
  Expect<
    Equal<
      TupleToObject<typeof tuple>,
      { tesla: 'tesla'; 'model 3': 'model 3'; 'model X': 'model X'; 'model Y': 'model Y' }
    >
  >
];
