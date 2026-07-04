export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-border/60 px-6 py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p>© {new Date().getFullYear()} Iqra Aamir · Crafted with care in Lahore.</p>
        <div className="flex items-center gap-5">
          <a
            href="mailto:iqra.aamir110@gmail.com"
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/iqra-aamir-aa0302374/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/BSSE24057"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a href="#home" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
