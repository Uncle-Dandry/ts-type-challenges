import type { MyExclude } from "./exclude";

/* _____________ Your Code Here _____________ */
type MyOmit<Obj, OmittedKeys> = {
	[PropertyKey in MyExclude<keyof Obj, OmittedKeys>]: Obj[PropertyKey];
};

/* _____________ Test Cases _____________ */
type cases = [
	Expect<Equal<Expected1, MyOmit<Todo, "description">>>,
	Expect<Equal<Expected2, MyOmit<Todo, "description" | "completed">>>,
];

interface Todo {
	title: string;
	description: string;
	completed: boolean;
}

interface Expected1 {
	title: string;
	completed: boolean;
}

interface Expected2 {
	title: string;
}
