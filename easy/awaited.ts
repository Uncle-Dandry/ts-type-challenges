/* _____________ Your Code Here _____________ */
type MyAwaited<AwaitedPromise> = AwaitedPromise extends Promise<infer PromiseData>
  ? PromiseData
  : never;
 
/* _____________ Test Cases _____________ */
type X = Promise<string>;
type Y = Promise<{ field: number }>;
 
type cases = [
  Expect<Equal<MyAwaited<X>, string>>,
  Expect<Equal<MyAwaited<Y>, { field: number }>>
];
