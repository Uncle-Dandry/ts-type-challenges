/* _____________ Your Code Here _____________ */
type firstArrayElement<Array extends any[]> = Array extends [infer First, ...infer _Rest]
  ? First
  : never;

/* _____________ Test Cases _____________ */
type cases = [
  Expect<Equal<firstArrayElement<[3, 2, 1]>, 3>>,
  Expect<Equal<firstArrayElement<[() => 123, { a: string }]>, () => 123>>,
  Expect<Equal<firstArrayElement<[]>, never>>,
  Expect<Equal<firstArrayElement<[undefined]>, undefined>>
];
