import type { Dependency } from "../types/dependency";

function semverParse(output: string): string | null {
  const match = output.match(/(\d+\.\d+[\w.\-]*)/);
  return match ? match[1] : null;
}

export const dependencies: Dependency[] = [
  // ─── Languages ────────────────────────────────────────
  {
    id: "python",
    name: "Python",
    description: "General-purpose programming language widely used in data science, web dev, and scripting.",
    category: "languages",
    icon: "🐍",
    website: "https://python.org",
    detect: { program: "python", args: ["--version"] },
    versionParse: semverParse,
    defaultVariant: "3.12",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Python.Python.3.12"], label: "winget" },
        { program: "choco", args: ["install", "python", "--version=3.12", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "python@3.12"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "python3"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "python3"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "python"], label: "pacman" },
      ],
    },
    variants: [
      {
        id: "3.9",
        label: "3.9",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Python.Python.3.9"], label: "winget" },
            { program: "choco", args: ["install", "python", "--version=3.9", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "python@3.9"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "python3.9"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "python3.9"], label: "dnf" },
          ],
        },
      },
      {
        id: "3.10",
        label: "3.10",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Python.Python.3.10"], label: "winget" },
            { program: "choco", args: ["install", "python", "--version=3.10", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "python@3.10"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "python3.10"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "python3.10"], label: "dnf" },
          ],
        },
      },
      {
        id: "3.11",
        label: "3.11",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Python.Python.3.11"], label: "winget" },
            { program: "choco", args: ["install", "python", "--version=3.11", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "python@3.11"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "python3.11"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "python3.11"], label: "dnf" },
          ],
        },
      },
      {
        id: "3.12",
        label: "3.12",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Python.Python.3.12"], label: "winget" },
            { program: "choco", args: ["install", "python", "--version=3.12", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "python@3.12"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "python3.12"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "python3.12"], label: "dnf" },
          ],
        },
      },
      {
        id: "3.13",
        label: "3.13",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Python.Python.3.13"], label: "winget" },
            { program: "choco", args: ["install", "python", "--version=3.13", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "python@3.13"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "python3.13"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "python3.13"], label: "dnf" },
          ],
        },
      },
    ],
  },
  {
    id: "nodejs",
    name: "Node.js",
    description: "JavaScript runtime built on V8. Essential for modern web development.",
    category: "languages",
    icon: "🟢",
    website: "https://nodejs.org",
    detect: { program: "node", args: ["--version"] },
    versionParse: (o) => semverParse(o.replace("v", "")),
    defaultVariant: "20",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "OpenJS.NodeJS.LTS"], label: "winget" },
        { program: "choco", args: ["install", "nodejs-lts", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "node@20"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "nodejs"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "nodejs"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "nodejs"], label: "pacman" },
      ],
    },
    variants: [
      {
        id: "18",
        label: "18 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "OpenJS.NodeJS", "-v", "18"], label: "winget" },
            { program: "choco", args: ["install", "nodejs", "--version=18", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "node@18"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "nodejs"], label: "apt" },
          ],
        },
      },
      {
        id: "20",
        label: "20 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "OpenJS.NodeJS.LTS"], label: "winget" },
            { program: "choco", args: ["install", "nodejs-lts", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "node@20"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "nodejs"], label: "apt" },
          ],
        },
      },
      {
        id: "22",
        label: "22 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "OpenJS.NodeJS", "-v", "22"], label: "winget" },
            { program: "choco", args: ["install", "nodejs", "--version=22", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "node@22"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "nodejs"], label: "apt" },
          ],
        },
      },
    ],
  },
  {
    id: "rust",
    name: "Rust",
    description: "Systems programming language focused on safety, speed, and concurrency.",
    category: "languages",
    icon: "🦀",
    website: "https://rust-lang.org",
    detect: { program: "rustc", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Rustlang.Rustup"], label: "winget" },
        { program: "choco", args: ["install", "rustup.install", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "sh", args: ["-c", "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y"], label: "rustup" },
        { program: "brew", args: ["install", "rustup"], label: "Homebrew" },
      ],
      linux: [
        { program: "sh", args: ["-c", "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y"], label: "rustup" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "rustup"], label: "pacman" },
      ],
    },
  },
  {
    id: "go",
    name: "Go",
    description: "Statically typed compiled language designed for simplicity and efficiency.",
    category: "languages",
    icon: "🔵",
    website: "https://go.dev",
    detect: { program: "go", args: ["version"] },
    versionParse: semverParse,
    defaultVariant: "1.22",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "GoLang.Go"], label: "winget" },
        { program: "choco", args: ["install", "golang", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "go"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "golang-go"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "golang"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "go"], label: "pacman" },
      ],
    },
    variants: [
      {
        id: "1.21",
        label: "1.21",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "GoLang.Go", "-v", "1.21"], label: "winget" },
            { program: "choco", args: ["install", "golang", "--version=1.21", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "go@1.21"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "golang-go"], label: "apt" },
          ],
        },
      },
      {
        id: "1.22",
        label: "1.22",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "GoLang.Go", "-v", "1.22"], label: "winget" },
            { program: "choco", args: ["install", "golang", "--version=1.22", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "go@1.22"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "golang-go"], label: "apt" },
          ],
        },
      },
      {
        id: "1.23",
        label: "1.23",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "GoLang.Go", "-v", "1.23"], label: "winget" },
            { program: "choco", args: ["install", "golang", "--version=1.23", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "go@1.23"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "golang-go"], label: "apt" },
          ],
        },
      },
    ],
  },
  {
    id: "php",
    name: "PHP",
    description: "Popular server-side scripting language for web development.",
    category: "languages",
    icon: "🐘",
    website: "https://php.net",
    detect: { program: "php", args: ["--version"] },
    versionParse: semverParse,
    defaultVariant: "8.3",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "PHP.PHP"], label: "winget" },
        { program: "choco", args: ["install", "php", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "php@8.3"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "php8.3"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "php"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "php"], label: "pacman" },
      ],
    },
    variants: [
      {
        id: "8.2",
        label: "8.2",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "PHP.PHP.8.2"], label: "winget" },
            { program: "choco", args: ["install", "php", "--version=8.2", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "php@8.2"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "php8.2"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "php"], label: "dnf" },
          ],
        },
      },
      {
        id: "8.3",
        label: "8.3",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "PHP.PHP.8.3"], label: "winget" },
            { program: "choco", args: ["install", "php", "--version=8.3", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "php@8.3"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "php8.3"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "php"], label: "dnf" },
          ],
        },
      },
    ],
  },
  {
    id: "java",
    name: "Java (JDK)",
    description: "Widely used object-oriented language. Required for Android dev, enterprise apps, and more.",
    category: "languages",
    icon: "☕",
    website: "https://adoptium.net",
    detect: { program: "java", args: ["--version"] },
    versionParse: semverParse,
    defaultVariant: "21",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "EclipseAdoptium.Temurin.21.JDK"], label: "winget" },
        { program: "choco", args: ["install", "temurin21", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "temurin@21"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "openjdk-21-jdk"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "java-21-openjdk-devel"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "jdk21-openjdk"], label: "pacman" },
      ],
    },
    variants: [
      {
        id: "17",
        label: "17 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "EclipseAdoptium.Temurin.17.JDK"], label: "winget" },
            { program: "choco", args: ["install", "temurin17", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "temurin@17"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "openjdk-17-jdk"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "java-17-openjdk-devel"], label: "dnf" },
            { program: "sudo", args: ["pacman", "-S", "--noconfirm", "jdk17-openjdk"], label: "pacman" },
          ],
        },
      },
      {
        id: "21",
        label: "21 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "EclipseAdoptium.Temurin.21.JDK"], label: "winget" },
            { program: "choco", args: ["install", "temurin21", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "temurin@21"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "openjdk-21-jdk"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "java-21-openjdk-devel"], label: "dnf" },
            { program: "sudo", args: ["pacman", "-S", "--noconfirm", "jdk21-openjdk"], label: "pacman" },
          ],
        },
      },
    ],
  },

  // ─── Package Managers ─────────────────────────────────
  {
    id: "npm",
    name: "npm",
    description: "Default package manager for Node.js. Comes bundled with Node.",
    category: "package-managers",
    icon: "📦",
    website: "https://npmjs.com",
    detect: { program: "npm", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "OpenJS.NodeJS.LTS"], label: "Install Node.js (includes npm)" },
      ],
      macos: [
        { program: "brew", args: ["install", "node"], label: "Install Node.js (includes npm)" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "nodejs", "npm"], label: "apt" },
      ],
    },
  },
  {
    id: "pnpm",
    name: "pnpm",
    description: "Fast, disk-efficient package manager for Node.js projects.",
    category: "package-managers",
    icon: "📦",
    website: "https://pnpm.io",
    detect: { program: "pnpm", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "pnpm.pnpm"], label: "winget" },
        { program: "choco", args: ["install", "pnpm", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "pnpm"], label: "Homebrew" },
      ],
      linux: [
        { program: "sh", args: ["-c", "curl -fsSL https://get.pnpm.io/install.sh | sh -"], label: "curl script" },
      ],
    },
  },
  {
    id: "bun",
    name: "Bun",
    description: "All-in-one JavaScript runtime, bundler, transpiler, and package manager.",
    category: "package-managers",
    icon: "🍞",
    website: "https://bun.sh",
    detect: { program: "bun", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Oven-sh.Bun"], label: "winget" },
      ],
      macos: [
        { program: "brew", args: ["install", "oven-sh/bun/bun"], label: "Homebrew" },
      ],
      linux: [
        { program: "sh", args: ["-c", "curl -fsSL https://bun.sh/install | bash"], label: "curl script" },
      ],
    },
  },
  {
    id: "pip",
    name: "pip",
    description: "Python's default package installer. Usually bundled with Python.",
    category: "package-managers",
    icon: "📦",
    website: "https://pip.pypa.io",
    detect: { program: "pip", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "python", args: ["-m", "ensurepip", "--upgrade"], label: "ensurepip" },
      ],
      macos: [
        { program: "python3", args: ["-m", "ensurepip", "--upgrade"], label: "ensurepip" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "python3-pip"], label: "apt" },
      ],
    },
  },
  {
    id: "uv",
    name: "UV",
    description: "Extremely fast Python package installer and resolver written in Rust.",
    category: "package-managers",
    icon: "⚡",
    website: "https://github.com/astral-sh/uv",
    detect: { program: "uv", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "astral-sh.uv"], label: "winget" },
        { program: "choco", args: ["install", "uv", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "uv"], label: "Homebrew" },
      ],
      linux: [
        { program: "sh", args: ["-c", "curl -LsSf https://astral.sh/uv/install.sh | sh"], label: "curl script" },
      ],
    },
  },
  {
    id: "conda",
    name: "Conda (Miniconda)",
    description: "Package, dependency, and environment manager for Python and data science.",
    category: "package-managers",
    icon: "🐍",
    website: "https://docs.conda.io",
    detect: { program: "conda", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Anaconda.Miniconda3"], label: "winget" },
        { program: "choco", args: ["install", "miniconda3", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "--cask", "miniconda"], label: "Homebrew" },
      ],
      linux: [
        { program: "sh", args: ["-c", "wget https://repo.anaconda.com/miniconda/Miniconda3-latest-Linux-x86_64.sh -O /tmp/miniconda.sh && bash /tmp/miniconda.sh -b"], label: "wget script" },
      ],
    },
  },
  {
    id: "composer",
    name: "Composer",
    description: "Dependency manager for PHP projects.",
    category: "package-managers",
    icon: "🎵",
    website: "https://getcomposer.org",
    detect: { program: "composer", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Composer.Composer"], label: "winget" },
        { program: "choco", args: ["install", "composer", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "composer"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "composer"], label: "apt" },
      ],
    },
  },
  {
    id: "cargo",
    name: "Cargo",
    description: "Rust's build system and package manager. Bundled with Rust.",
    category: "package-managers",
    icon: "📦",
    website: "https://doc.rust-lang.org/cargo",
    detect: { program: "cargo", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Rustlang.Rustup"], label: "Install Rust (includes Cargo)" },
      ],
      macos: [
        { program: "sh", args: ["-c", "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y"], label: "Install Rust (includes Cargo)" },
      ],
      linux: [
        { program: "sh", args: ["-c", "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y"], label: "Install Rust (includes Cargo)" },
      ],
    },
  },

  // ─── GPU / ML ─────────────────────────────────────────
  {
    id: "cuda",
    name: "NVIDIA CUDA Toolkit",
    description: "Parallel computing platform for NVIDIA GPUs. Required for deep learning frameworks.",
    category: "gpu-ml",
    icon: "🎮",
    website: "https://developer.nvidia.com/cuda-toolkit",
    detect: { program: "nvcc", args: ["--version"] },
    versionParse: (o) => {
      const m = o.match(/release (\d+\.\d+)/);
      return m ? m[1] : null;
    },
    defaultVariant: "12.6",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Nvidia.CUDA"], label: "winget" },
        { program: "choco", args: ["install", "cuda", "-y"], label: "Chocolatey" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "nvidia-cuda-toolkit"], label: "apt" },
      ],
    },
    variants: [
      {
        id: "12.4",
        label: "12.4",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Nvidia.CUDA", "-v", "12.4"], label: "winget" },
            { program: "choco", args: ["install", "cuda", "--version=12.4", "-y"], label: "Chocolatey" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "nvidia-cuda-toolkit"], label: "apt" },
          ],
        },
      },
      {
        id: "12.6",
        label: "12.6",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Nvidia.CUDA", "-v", "12.6"], label: "winget" },
            { program: "choco", args: ["install", "cuda", "--version=12.6", "-y"], label: "Chocolatey" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "nvidia-cuda-toolkit"], label: "apt" },
          ],
        },
      },
    ],
  },
  {
    id: "nvidia-driver",
    name: "NVIDIA Driver",
    description: "GPU driver required for CUDA and GPU-accelerated computing.",
    category: "gpu-ml",
    icon: "🖥️",
    website: "https://www.nvidia.com/drivers",
    detect: { program: "nvidia-smi", args: [] },
    versionParse: (o) => {
      const m = o.match(/Driver Version: ([\d.]+)/);
      return m ? m[1] : null;
    },
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Nvidia.GeForceExperience"], label: "winget (GeForce Experience)" },
        { program: "choco", args: ["install", "geforce-experience", "-y"], label: "Chocolatey" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "nvidia-driver-535"], label: "apt" },
      ],
    },
  },

  // ─── Tools ────────────────────────────────────────────
  {
    id: "git",
    name: "Git",
    description: "Distributed version control system. The backbone of modern development.",
    category: "tools",
    icon: "🔀",
    website: "https://git-scm.com",
    detect: { program: "git", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Git.Git"], label: "winget" },
        { program: "choco", args: ["install", "git", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "git"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "git"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "git"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "git"], label: "pacman" },
      ],
    },
  },
  {
    id: "docker",
    name: "Docker",
    description: "Container platform for building, shipping, and running applications.",
    category: "tools",
    icon: "🐳",
    website: "https://docker.com",
    detect: { program: "docker", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Docker.DockerDesktop"], label: "winget" },
        { program: "choco", args: ["install", "docker-desktop", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "--cask", "docker"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "docker.io"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "docker"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "docker"], label: "pacman" },
      ],
    },
  },
  {
    id: "cmake",
    name: "CMake",
    description: "Cross-platform build system generator for C/C++ projects.",
    category: "tools",
    icon: "🔧",
    website: "https://cmake.org",
    detect: { program: "cmake", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Kitware.CMake"], label: "winget" },
        { program: "choco", args: ["install", "cmake", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "cmake"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "cmake"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "cmake"], label: "dnf" },
        { program: "sudo", args: ["pacman", "-S", "--noconfirm", "cmake"], label: "pacman" },
      ],
    },
  },
  {
    id: "vscode",
    name: "VS Code",
    description: "Lightweight but powerful source code editor by Microsoft.",
    category: "tools",
    icon: "💻",
    website: "https://code.visualstudio.com",
    detect: { program: "code", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Microsoft.VisualStudioCode"], label: "winget" },
        { program: "choco", args: ["install", "vscode", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "--cask", "visual-studio-code"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["snap", "install", "code", "--classic"], label: "snap" },
      ],
    },
  },

  // ─── Runtimes ─────────────────────────────────────────
  {
    id: "dotnet",
    name: ".NET SDK",
    description: "Cross-platform runtime and SDK for building .NET applications.",
    category: "runtimes",
    icon: "🟣",
    website: "https://dotnet.microsoft.com",
    detect: { program: "dotnet", args: ["--version"] },
    versionParse: semverParse,
    defaultVariant: "8",
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "Microsoft.DotNet.SDK.8"], label: "winget" },
        { program: "choco", args: ["install", "dotnet-sdk", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "--cask", "dotnet-sdk"], label: "Homebrew" },
      ],
      linux: [
        { program: "sudo", args: ["apt", "install", "-y", "dotnet-sdk-8.0"], label: "apt" },
        { program: "sudo", args: ["dnf", "install", "-y", "dotnet-sdk-8.0"], label: "dnf" },
      ],
    },
    variants: [
      {
        id: "6",
        label: "6 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Microsoft.DotNet.SDK.6"], label: "winget" },
            { program: "choco", args: ["install", "dotnet-6.0-sdk", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "--cask", "dotnet-sdk"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "dotnet-sdk-6.0"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "dotnet-sdk-6.0"], label: "dnf" },
          ],
        },
      },
      {
        id: "8",
        label: "8 LTS",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Microsoft.DotNet.SDK.8"], label: "winget" },
            { program: "choco", args: ["install", "dotnet-8.0-sdk", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "--cask", "dotnet-sdk"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "dotnet-sdk-8.0"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "dotnet-sdk-8.0"], label: "dnf" },
          ],
        },
      },
      {
        id: "9",
        label: "9",
        install: {
          windows: [
            { program: "winget", args: ["install", "-e", "--id", "Microsoft.DotNet.SDK.9"], label: "winget" },
            { program: "choco", args: ["install", "dotnet-9.0-sdk", "-y"], label: "Chocolatey" },
          ],
          macos: [
            { program: "brew", args: ["install", "--cask", "dotnet-sdk"], label: "Homebrew" },
          ],
          linux: [
            { program: "sudo", args: ["apt", "install", "-y", "dotnet-sdk-9.0"], label: "apt" },
            { program: "sudo", args: ["dnf", "install", "-y", "dotnet-sdk-9.0"], label: "dnf" },
          ],
        },
      },
    ],
  },
  {
    id: "deno",
    name: "Deno",
    description: "Secure runtime for JavaScript and TypeScript with built-in tooling.",
    category: "runtimes",
    icon: "🦕",
    website: "https://deno.land",
    detect: { program: "deno", args: ["--version"] },
    versionParse: semverParse,
    install: {
      windows: [
        { program: "winget", args: ["install", "-e", "--id", "DenoLand.Deno"], label: "winget" },
        { program: "choco", args: ["install", "deno", "-y"], label: "Chocolatey" },
      ],
      macos: [
        { program: "brew", args: ["install", "deno"], label: "Homebrew" },
      ],
      linux: [
        { program: "sh", args: ["-c", "curl -fsSL https://deno.land/install.sh | sh"], label: "curl script" },
      ],
    },
  },
];
