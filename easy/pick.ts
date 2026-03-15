import { MyExtract } from "./extract"

interface Todo {
  title: string;
  description: string;
  completed: boolean;
  sdsodfjk: () => string;
}

interface Expected1 {
  title: string;
}

interface Expected2 {
  title: string;
  completed: boolean;
}

/* _____________ Your Code Here _____________ */

type MyPick<PickedObject, PickedKeys extends keyof PickedObject> = {
  [
    PropertyKey in keyof PickedObject extends {}
      ? MyExtract<keyof PickedObject, PickedKeys>
      : never
  ]: PickedObject[PropertyKey]
}

type MyPickEasy<PickedObject, PickedKeys extends keyof PickedObject> = {
  [PropertyKey in MyExtract<keyof PickedObject, PickedKeys>]: PickedObject[PropertyKey]
}

/* _____________ Test Cases _____________ */

type cases = [
  Expect<Equal<Expected1, MyPick<Todo, "title">>>,
  Expect<Equal<Expected2, MyPick<Todo, "title" | "completed">>>
];
type dsd = MyPick<Todo, "title" | "sdsodfjk">
// ?^
