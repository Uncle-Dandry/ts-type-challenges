/* _____________ Your Code Here _____________ */
export type MyExtract<Union, Included> = Union extends Included ? Union : never

/* _____________ Test Cases _____________ */
type cases = [
  Expect<Equal<MyExtract<'a' | 'b' | 'c', 'a'>, Extract<'a' | 'b' | 'c', 'a'>>>,
  Expect<
    Equal<MyExtract<'a' | 'b' | 'c', 'a' | 'b'>, Extract<'a' | 'b' | 'c', 'a' | 'b'>>
  >,
  Expect<
    Equal<
      MyExtract<string | number | (() => void), Function>,
      Extract<string | number | (() => void), Function>
    >
  >
];
