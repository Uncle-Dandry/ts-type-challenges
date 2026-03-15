/* _____________ Your Code Here _____________ */
type MyRequired<Obj> = {
  [Property in keyof Obj]-?: Obj[Property]
};
 
/* _____________ Test Cases _____________ */
type cases = [Expect<Equal<MyRequired<Todo1>, Required<Todo1>>>];
 
interface Todo1 {
  title?: string;
  description: string;
  completed?: boolean;
  meta: {
    author: string;
  };
}

type dfkdf = MyRequired<Todo1>
