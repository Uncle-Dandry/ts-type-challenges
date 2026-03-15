/* _____________ Your Code Here _____________ */
type MyPartial<Obj> = {
  [Property in keyof Obj]?: Obj[Property]
};
 
/* _____________ Test Cases _____________ */
type cases = [Expect<Equal<MyPartial<Todo1>, Partial<Todo1>>>];
 
interface Todo1 {
  title?: string;
  description: string;
  completed?: boolean;
  meta: {
    author: string;
  };
}

type dfkdf = MyPartial<Todo1>
