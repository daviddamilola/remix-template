export function meta() {
  return [{ title: "About · React Router Template" }];
}

export default function About() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        A second route, here to prove routing works. Delete it.
      </p>
    </main>
  );
}
