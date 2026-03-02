// ─── Features ────────────────────────────────────────────────────

export interface Feature {
  id: string
  icon: string  // lucide icon name
  title: string
  description: string
  color: string
  tag?: string
}

export const FEATURES: Feature[] = [
  {
    id: 'addons',
    icon: 'puzzle',
    title: 'One-click add-ons',
    description: 'Deploy Prometheus, Grafana, Redis, Kafka, Postgres, and more with a single action. Helm charts pre-configured for your cluster.',
    color: 'var(--ctp-mauve)',
    tag: 'Helm',
  },
  {
    id: 'graph',
    icon: 'network',
    title: 'Graph field view',
    description: 'See your entire microservice topology rendered as an interactive graph. Services, databases, queues — all wired together visually.',
    color: 'var(--ctp-blue)',
    tag: 'Visualize',
  },
  {
    id: 'yaml',
    icon: 'file-code',
    title: 'YAML editor + live apply',
    description: 'Edit manifests with syntax awareness and apply changes to your cluster instantly. Diffs, validation, and rollback built in.',
    color: 'var(--ctp-green)',
    tag: 'Editor',
  },
  {
    id: 'logs',
    icon: 'terminal',
    title: 'Pod logs & status',
    description: 'Stream logs from any pod, inspect events, and monitor readiness — all without leaving the IDE.',
    color: 'var(--ctp-peach)',
    tag: 'Debug',
  },
  {
    id: 'namespaces',
    icon: 'box',
    title: 'Namespaces as domains',
    description: 'Organize workloads by namespace like project domains. Drill into any namespace and explore its full resource graph.',
    color: 'var(--ctp-teal)',
    tag: 'Organize',
  },
  {
    id: 'production',
    icon: 'rocket',
    title: 'Production-ready path',
    description: 'Start on minikube or kind, iterate locally, then point Endfield at your cloud cluster. Same workflow, any environment.',
    color: 'var(--ctp-sapphire)',
    tag: 'Deploy',
  },
]

// ─── Download platforms ───────────────────────────────────────────

export interface Platform {
  id: string
  name: string
  icon: string  // lucide icon name
  description: string
  arch: string[]
  fileExt: string
}

export const PLATFORMS: Platform[] = [
  {
    id: 'macos',
    name: 'macOS',
    icon: 'apple',
    description: 'Universal binary for Apple Silicon and Intel Macs.',
    arch: ['Apple Silicon', 'Intel x86_64'],
    fileExt: '.dmg',
  },
  {
    id: 'windows',
    name: 'Windows',
    icon: 'monitor',
    description: 'Installer for Windows 10 and 11 (64-bit).',
    arch: ['x86_64'],
    fileExt: '.msi',
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: 'terminal',
    description: 'AppImage and .deb for modern Linux distributions.',
    arch: ['x86_64', 'aarch64'],
    fileExt: '.AppImage',
  },
]

// ─── FAQ ─────────────────────────────────────────────────────────

export interface FAQItem {
  q: string
  a: string
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    q: 'What exactly is Endfield?',
    a: 'Endfield is a desktop IDE for Kubernetes infrastructure. It gives you a visual graph of your microservices, one-click Helm add-ons, a YAML editor with live apply, and pod log streaming — all in one native app built with Tauri.',
  },
  {
    q: 'Do I need an existing Kubernetes cluster?',
    a: 'No. Endfield works with local clusters (minikube, kind, Docker Desktop) out of the box. You can start locally and point it at a remote cluster later using your existing kubeconfig.',
  },
  {
    q: 'Is Helm required to use add-ons?',
    a: 'Helm is used under the hood to deploy add-ons, but you don\'t need to write or maintain charts yourself. Endfield handles Helm operations through a clean UI. Raw manifests are supported too.',
  },
  {
    q: 'How does Endfield access my cluster credentials?',
    a: 'Endfield reads your local kubeconfig (the same file kubectl uses). Credentials never leave your machine — all cluster communication happens locally from the desktop app. No cloud relay, no telemetry.',
  },
  {
    q: 'What\'s on the roadmap?',
    a: 'Planned features include multi-cluster switching, a built-in terminal, Helm release diffing, and a plugin system for custom add-on registries. Early access subscribers will shape priorities.',
  },
  {
    q: 'What\'s the pricing model?',
    a: 'TBD. We\'re exploring options including a free tier for individual developers and a paid tier for teams. Join the waitlist to be notified when pricing is announced.',
  },
]

// ─── Stat cards ───────────────────────────────────────────────────

export interface StatCard {
  icon: string
  label: string
  detail: string
  color: string
}

export const STAT_CARDS: StatCard[] = [
  {
    icon: 'package',
    label: 'Helm add-ons',
    detail: 'One-click deploy',
    color: 'var(--ctp-mauve)',
  },
  {
    icon: 'network',
    label: 'Graph view',
    detail: 'Full topology',
    color: 'var(--ctp-blue)',
  },
  {
    icon: 'terminal',
    label: 'Pod logs',
    detail: 'Live streaming',
    color: 'var(--ctp-peach)',
  },
  {
    icon: 'file-code',
    label: 'YAML editor',
    detail: 'Live apply',
    color: 'var(--ctp-green)',
  },
]
