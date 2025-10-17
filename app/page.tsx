import ThemeToggle from '../components/ThemeToggle';

export default function Page() {
  return (
    <main className="container">
      <h1>Dark Mode Toggle</h1>
      <p>A minimal example with persisted preference.</p>
      <ThemeToggle />
    </main>
  );
}
