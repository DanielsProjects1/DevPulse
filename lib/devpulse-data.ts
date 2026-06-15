export type Stack = "React" | "Java" | "Python" | "Rust"

export type Repo = { name: string; url: string; stars: string; desc: string }
export type Severity = "critical" | "high" | "medium"
export type Cve = { id: string; title: string; severity: Severity }
export type NpmPkg = { name: string; version: string; url: string }
export type NewsItem = { title: string; source: string; url: string }

export type StackData = {
  repos: Repo[]
  cves: Cve[]
  packages: NpmPkg[]
  maven: string
  news: NewsItem[]
}

export const STACKS: Stack[] = ["React", "Java", "Python", "Rust"]

export const DATA: Record<Stack, StackData> = {
  React: {
    repos: [
      { name: "facebook/react", url: "https://github.com/facebook/react", stars: "232k", desc: "The library for web and native UIs" },
      { name: "vercel/next.js", url: "https://github.com/vercel/next.js", stars: "127k", desc: "The React Framework" },
      { name: "shadcn-ui/ui", url: "https://github.com/shadcn-ui/ui", stars: "79k", desc: "Beautifully designed components" },
      { name: "TanStack/query", url: "https://github.com/TanStack/query", stars: "44k", desc: "Powerful async state management" },
      { name: "pmndrs/zustand", url: "https://github.com/pmndrs/zustand", stars: "48k", desc: "Bear necessities for state" },
    ],
    cves: [
      { id: "CVE-2025-29927", title: "Next.js middleware authorization bypass", severity: "critical" },
      { id: "CVE-2024-43788", title: "Webpack DOM clobbering via crafted chunk", severity: "high" },
      { id: "CVE-2024-4068", title: "braces uncontrolled resource consumption", severity: "medium" },
    ],
    packages: [
      { name: "react", version: "19.1.0", url: "https://www.npmjs.com/package/react" },
      { name: "next", version: "16.0.1", url: "https://www.npmjs.com/package/next" },
      { name: "vite", version: "6.0.7", url: "https://www.npmjs.com/package/vite" },
      { name: "@tanstack/react-query", version: "5.62.8", url: "https://www.npmjs.com/package/@tanstack/react-query" },
    ],
    maven: "React tooling rarely ships through Maven Central, but JVM-based SSR bridges keep evolving. The latest j2v8 release improves Node bindings for server-side React rendering inside Spring Boot, while GraalJS continues to mature as a polyglot runtime for executing React bundles without a separate Node process.",
    news: [
      { title: "React Compiler reaches general availability", source: "React Blog", url: "https://react.dev/blog" },
      { title: "Next.js 16 makes Turbopack the default bundler", source: "Vercel", url: "https://nextjs.org/blog" },
      { title: "The state of server components in 2026", source: "Smashing Magazine", url: "https://www.smashingmagazine.com" },
    ],
  },
  Java: {
    repos: [
      { name: "spring-projects/spring-boot", url: "https://github.com/spring-projects/spring-boot", stars: "76k", desc: "Production-ready Spring apps" },
      { name: "elastic/elasticsearch", url: "https://github.com/elastic/elasticsearch", stars: "71k", desc: "Distributed search engine" },
      { name: "ReactiveX/RxJava", url: "https://github.com/ReactiveX/RxJava", stars: "48k", desc: "Reactive Extensions for the JVM" },
      { name: "google/guava", url: "https://github.com/google/guava", stars: "50k", desc: "Google core libraries for Java" },
      { name: "quarkusio/quarkus", url: "https://github.com/quarkusio/quarkus", stars: "14k", desc: "Supersonic subatomic Java" },
    ],
    cves: [
      { id: "CVE-2025-22228", title: "Spring Security BCrypt bypass on long inputs", severity: "critical" },
      { id: "CVE-2024-38821", title: "Spring WebFlux static resource auth bypass", severity: "high" },
      { id: "CVE-2024-38816", title: "Spring path traversal in functional routing", severity: "medium" },
    ],
    packages: [
      { name: "spring-boot-starter", version: "3.4.1", url: "https://central.sonatype.com" },
      { name: "jackson-databind", version: "2.18.2", url: "https://central.sonatype.com" },
      { name: "junit-jupiter", version: "5.11.4", url: "https://central.sonatype.com" },
      { name: "slf4j-api", version: "2.0.16", url: "https://central.sonatype.com" },
    ],
    maven: "Maven Central saw a strong release cadence this cycle. Spring Boot 3.4.1 landed with refined SSL bundle reloading and structured logging defaults. Jackson 2.18 brought faster databinding and improved record support, while the Maven 4 release candidates stabilized the new consumer POM model and build/consumer separation for cleaner published artifacts.",
    news: [
      { title: "JDK 24 ships with generational Shenandoah GC", source: "Inside Java", url: "https://inside.java" },
      { title: "Spring Framework 7 roadmap targets Jakarta EE 11", source: "InfoQ", url: "https://www.infoq.com" },
      { title: "Project Valhalla value types preview lands", source: "OpenJDK", url: "https://openjdk.org" },
    ],
  },
  Python: {
    repos: [
      { name: "fastapi/fastapi", url: "https://github.com/fastapi/fastapi", stars: "79k", desc: "Modern, fast web framework" },
      { name: "astral-sh/ruff", url: "https://github.com/astral-sh/ruff", stars: "35k", desc: "Extremely fast Python linter" },
      { name: "psf/black", url: "https://github.com/psf/black", stars: "39k", desc: "The uncompromising formatter" },
      { name: "pydantic/pydantic", url: "https://github.com/pydantic/pydantic", stars: "22k", desc: "Data validation using type hints" },
      { name: "astral-sh/uv", url: "https://github.com/astral-sh/uv", stars: "40k", desc: "An extremely fast package manager" },
    ],
    cves: [
      { id: "CVE-2024-3772", title: "Pydantic ReDoS in email validation", severity: "critical" },
      { id: "CVE-2024-35195", title: "Requests proxy auth leak across redirects", severity: "high" },
      { id: "CVE-2024-34064", title: "Jinja2 xmlattr injection via attribute keys", severity: "medium" },
    ],
    packages: [
      { name: "fastapi", version: "0.115.6", url: "https://pypi.org/project/fastapi" },
      { name: "pydantic", version: "2.10.4", url: "https://pypi.org/project/pydantic" },
      { name: "ruff", version: "0.8.4", url: "https://pypi.org/project/ruff" },
      { name: "uv", version: "0.5.11", url: "https://pypi.org/project/uv" },
    ],
    maven: "While Python lives on PyPI, JVM interop stays relevant: the latest Jython and GraalPy releases on Maven Central improve CPython compatibility for embedding Python inside Java services. GraalPy now passes a larger share of the CPython test suite and ships better NumPy support, making polyglot data pipelines on the JVM more practical.",
    news: [
      { title: "Python 3.14 enables free-threaded builds by default", source: "Python.org", url: "https://www.python.org" },
      { title: "uv overtakes pip in CI adoption surveys", source: "Astral Blog", url: "https://astral.sh/blog" },
      { title: "Typing PEP for lazy annotations finalized", source: "Real Python", url: "https://realpython.com" },
    ],
  },
  Rust: {
    repos: [
      { name: "rust-lang/rust", url: "https://github.com/rust-lang/rust", stars: "100k", desc: "Empowering everyone to build reliable software" },
      { name: "tokio-rs/tokio", url: "https://github.com/tokio-rs/tokio", stars: "28k", desc: "Async runtime for Rust" },
      { name: "tauri-apps/tauri", url: "https://github.com/tauri-apps/tauri", stars: "86k", desc: "Build smaller, faster desktop apps" },
      { name: "BurntSushi/ripgrep", url: "https://github.com/BurntSushi/ripgrep", stars: "50k", desc: "Recursively search with regex" },
      { name: "serde-rs/serde", url: "https://github.com/serde-rs/serde", stars: "9k", desc: "Serialization framework" },
    ],
    cves: [
      { id: "CVE-2024-43806", title: "rustls infinite loop on close_notify", severity: "critical" },
      { id: "CVE-2024-27308", title: "mio unsoundness in named pipe handling", severity: "high" },
      { id: "CVE-2024-24576", title: "Windows command arg escaping flaw", severity: "medium" },
    ],
    packages: [
      { name: "tokio", version: "1.42.0", url: "https://crates.io/crates/tokio" },
      { name: "serde", version: "1.0.216", url: "https://crates.io/crates/serde" },
      { name: "clap", version: "4.5.23", url: "https://crates.io/crates/clap" },
      { name: "axum", version: "0.8.1", url: "https://crates.io/crates/axum" },
    ],
    maven: "Rust mostly bypasses Maven, but cross-compilation bridges matter for Android and JVM teams. The latest j4rs and jni-rs releases on Maven Central streamline calling Rust from Java, and Mozilla's UniFFI tooling now generates cleaner Kotlin bindings, letting teams ship a shared Rust core across Android and server JVM workloads.",
    news: [
      { title: "Rust 2024 edition stabilizes async closures", source: "Rust Blog", url: "https://blog.rust-lang.org" },
      { title: "Tokio adds first-class io_uring support", source: "Tokio", url: "https://tokio.rs/blog" },
      { title: "The Rust Foundation reports record crate growth", source: "Rust Foundation", url: "https://foundation.rust-lang.org" },
    ],
  },
}
