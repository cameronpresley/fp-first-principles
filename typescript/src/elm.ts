type Model<T> = T;
type Command<E> = "Quit" extends E ? E : never;
type View<T, E> = (t: Model<T>) => Promise<Command<E>>;
type Update<T, E> = (t: Model<T>, c: Command<E>) => Model<T>;

export async function modelViewUpdate<T, E>(
  model: Model<T>,
  view: View<T, E>,
  update: Update<T, E>
): Promise<void> {
  console.clear();
  const command = await view(model);

  if (command === "Exit") {
    process.exit(0);
  }
  const newModel = update(model, command);
  await modelViewUpdate(newModel, view, update);
}
