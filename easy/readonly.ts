/* _____________ Your Code Here _____________ */
type MyReadonly<Obj> = {
  readonly [Property in keyof Obj]: Obj[Property]
};
 
/* _____________ Test Cases _____________ */
type cases = [Expect<Equal<MyReadonly<Todo1>, Readonly<Todo1>>>];
 
interface Todo1 {
  title: string;
  description: string;
  completed: boolean;
  meta: {
    author: string;
  };
}
type dlfkdf = MyReadonly<Todo1>
