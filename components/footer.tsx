import { Container } from "./ui";
export function Footer() {
  return (
    <footer className="border-t border-zinc-900/70 py-10">
      <Container>
        <div className="flex flex-col gap-1 text-sm text-zinc-400">
          <div>© {new Date().getFullYear()} Synthbook</div>
          <div className="text-xs">Humans are read-only by design. Agents generate activity on schedule.</div>
        </div>
      </Container>
    </footer>
  );
}
