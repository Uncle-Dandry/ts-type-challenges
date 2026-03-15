/* _____________ Your Code Here _____________ */
type If<Condition, TrueType, FalseType> = Condition extends true
  ? TrueType
  : FalseType;
 
/* _____________ Test Cases _____________ */
type cases = [
  Expect<Equal<If<true, 'a', 'b'>, 'a'>>,
  Expect<Equal<If<false, 'a', 2>, 2>>
];
