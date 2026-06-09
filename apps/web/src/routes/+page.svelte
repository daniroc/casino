<script lang="ts">
  type GameCard = {
    readonly name: string;
    readonly description: string;
    readonly status: string;
    readonly icon: string;
  };

  type StatCard = {
    readonly label: string;
    readonly value: string;
    readonly detail: string;
  };

  const games: readonly GameCard[] = [
    {
      name: 'Ruleta',
      description: 'Apuestas por número, rojo/negro o par/impar con RNG interno inyectable.',
      status: 'Fase 1',
      icon: '🎡'
    },
    {
      name: 'Blackjack',
      description: 'Mesa individual con pedir carta, plantarse y doble apuesta opcional.',
      status: 'Fase 2',
      icon: '🃏'
    },
    {
      name: 'Carreras',
      description: 'Ocho caballos virtuales con pesos probabilísticos configurables.',
      status: 'Fase 3',
      icon: '🏇'
    },
    {
      name: 'Tragaperras',
      description: 'Tres rodillos con símbolos, frecuencias y multiplicadores administrables.',
      status: 'Fase 3',
      icon: '🍭'
    }
  ];

  const stats: readonly StatCard[] = [
    { label: 'Stack', value: 'Full Stack', detail: 'SvelteKit + NestJS + PostgreSQL' },
    { label: 'Arquitectura', value: 'Hexagonal', detail: 'Dominio aislado mediante puertos' },
    { label: 'Cobertura', value: '80%', detail: 'Objetivo mínimo de pruebas' }
  ];
</script>

<svelte:head>
  <title>Candy Casino Platform</title>
</svelte:head>

<main class="page-shell">
  <header class="site-header" aria-label="Cabecera principal">
    <a class="brand" href="/" aria-label="Candy Casino Platform - inicio">
      <span class="brand__mark" aria-hidden="true">🍬</span>
      <span>Candy Casino</span>
    </a>

    <nav class="nav" aria-label="Navegación principal">
      <a href="#games">Juegos</a>
      <a href="#wallet">Monedero</a>
      <a href="#roadmap">Roadmap</a>
    </nav>
  </header>

  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__content">
      <p class="eyebrow">Proyecto académico · DAW · Arquitectura hexagonal</p>
      <h1 id="hero-title">Una plataforma casino de aprendizaje con caramelos virtuales.</h1>
      <p class="hero__description">
        Practica APIs REST, WebSockets, seguridad, transacciones y testing con una interfaz moderna,
        accesible y preparada para modo oscuro.
      </p>

      <div class="hero__actions" aria-label="Acciones principales">
        <a class="button button--primary" href="#games">Explorar juegos</a>
        <a class="button button--secondary" href="#wallet">Ver monedero</a>
      </div>
    </div>

    <aside class="wallet-preview" id="wallet" aria-labelledby="wallet-title">
      <p class="eyebrow">Monedero virtual</p>
      <h2 id="wallet-title">12 450 Caramelos</h2>
      <p>Saldo de ejemplo sin dinero real. Las operaciones nunca permiten balance negativo.</p>
      <dl class="transaction-list" aria-label="Últimos movimientos de ejemplo">
        <div>
          <dt>Bonificación</dt>
          <dd>+500</dd>
        </div>
        <div>
          <dt>Apuesta ruleta</dt>
          <dd>-75</dd>
        </div>
        <div>
          <dt>Premio</dt>
          <dd>+150</dd>
        </div>
      </dl>
    </aside>
  </section>

  <section class="stats-grid" aria-label="Indicadores del proyecto">
    {#each stats as stat}
      <article class="stat-card">
        <p>{stat.label}</p>
        <strong>{stat.value}</strong>
        <span>{stat.detail}</span>
      </article>
    {/each}
  </section>

  <section class="section" id="games" aria-labelledby="games-title">
    <div class="section__heading">
      <p class="eyebrow">Juegos disponibles</p>
      <h2 id="games-title">Diseñados para practicar dominio, casos de uso y adaptadores.</h2>
    </div>

    <div class="games-grid">
      {#each games as game}
        <article class="game-card">
          <div class="game-card__icon" aria-hidden="true">{game.icon}</div>
          <div>
            <p class="game-card__status">{game.status}</p>
            <h3>{game.name}</h3>
            <p>{game.description}</p>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <section class="roadmap" id="roadmap" aria-labelledby="roadmap-title">
    <div>
      <p class="eyebrow">Roadmap</p>
      <h2 id="roadmap-title">Entrega incremental para equipos académicos.</h2>
    </div>
    <ol>
      <li><strong>Fase 1:</strong> autenticación, perfil, monedero y ruleta.</li>
      <li><strong>Fase 2:</strong> blackjack, ranking y bonificaciones.</li>
      <li><strong>Fase 3:</strong> carreras, tragaperras y WebSockets.</li>
      <li><strong>Fase 4:</strong> administración, configuración dinámica y logs.</li>
    </ol>
  </section>
</main>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  :global(a) {
    color: inherit;
  }

  .page-shell {
    inline-size: min(100% - var(--space-6), 72rem);
    margin-inline: auto;
    padding-block: var(--space-6) var(--space-12);
  }

  .site-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-pill);
    background: color-mix(in srgb, var(--color-surface) 84%, transparent);
    box-shadow: var(--shadow-sm);
  }

  .brand,
  .nav,
  .hero__actions {
    display: flex;
    align-items: center;
  }

  .brand {
    gap: var(--space-2);
    font-weight: 800;
    text-decoration: none;
  }

  .brand__mark {
    display: grid;
    inline-size: 2.5rem;
    block-size: 2.5rem;
    place-items: center;
    border-radius: var(--radius-pill);
    background: var(--color-accent);
    color: var(--color-accent-contrast);
  }

  .nav {
    gap: var(--space-1);
  }

  .nav a,
  .button {
    border-radius: var(--radius-pill);
    font-weight: 700;
    text-decoration: none;
    transition:
      background-color var(--transition-fast),
      color var(--transition-fast),
      transform var(--transition-fast);
  }

  .nav a {
    padding: var(--space-2) var(--space-3);
    color: var(--color-text-muted);
  }

  .nav a:hover {
    background: var(--color-surface-muted);
    color: var(--color-text);
  }

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(18rem, 0.75fr);
    gap: var(--space-8);
    align-items: center;
    padding-block: var(--space-12);
  }

  .hero__content,
  .section__heading {
    max-inline-size: 43rem;
  }

  .eyebrow {
    margin: 0 0 var(--space-2);
    color: var(--color-primary);
    font-size: 0.875rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1,
  h2,
  h3,
  p {
    margin-block-start: 0;
  }

  h1,
  h2,
  h3 {
    color: var(--color-text);
    line-height: 1.05;
  }

  h1 {
    margin-block-end: var(--space-4);
    font-size: clamp(2.4rem, 6vw, 5.75rem);
    letter-spacing: -0.06em;
  }

  h2 {
    margin-block-end: var(--space-3);
    font-size: clamp(1.8rem, 4vw, 3rem);
    letter-spacing: -0.04em;
  }

  h3 {
    margin-block-end: var(--space-2);
    font-size: 1.35rem;
  }

  .hero__description {
    max-inline-size: 38rem;
    color: var(--color-text-muted);
    font-size: clamp(1.05rem, 2vw, 1.25rem);
    line-height: 1.65;
  }

  .hero__actions {
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-block-start: var(--space-6);
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-block-size: 3rem;
    padding-inline: var(--space-6);
  }

  .button:hover {
    transform: translateY(-0.125rem);
  }

  .button--primary {
    background: var(--color-primary);
    color: var(--color-primary-contrast);
    box-shadow: var(--shadow-md);
  }

  .button--primary:hover {
    background: var(--color-primary-hover);
  }

  .button--secondary {
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text);
  }

  .wallet-preview,
  .stat-card,
  .game-card,
  .roadmap {
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
  }

  .wallet-preview {
    padding: var(--space-6);
    border-radius: var(--radius-lg);
  }

  .wallet-preview h2 {
    color: var(--color-secondary);
  }

  .wallet-preview p,
  .game-card p,
  .stat-card span,
  .roadmap li {
    color: var(--color-text-muted);
    line-height: 1.6;
  }

  .transaction-list {
    display: grid;
    gap: var(--space-2);
    margin: var(--space-6) 0 0;
  }

  .transaction-list div {
    display: flex;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background: var(--color-surface-muted);
  }

  .transaction-list dt,
  .transaction-list dd {
    margin: 0;
  }

  .transaction-list dd {
    color: var(--color-success);
    font-weight: 800;
  }

  .stats-grid,
  .games-grid {
    display: grid;
    gap: var(--space-4);
  }

  .stats-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .stat-card {
    padding: var(--space-4);
    border-radius: var(--radius-md);
  }

  .stat-card p {
    color: var(--color-text-muted);
    font-size: 0.9rem;
  }

  .stat-card strong {
    display: block;
    margin-block-end: var(--space-1);
    color: var(--color-text);
    font-size: 1.7rem;
  }

  .section,
  .roadmap {
    margin-block-start: var(--space-12);
  }

  .games-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin-block-start: var(--space-6);
  }

  .game-card {
    display: grid;
    gap: var(--space-4);
    padding: var(--space-4);
    border-radius: var(--radius-lg);
  }

  .game-card__icon {
    display: grid;
    inline-size: 3rem;
    block-size: 3rem;
    place-items: center;
    border-radius: var(--radius-md);
    background: var(--color-surface-muted);
    font-size: 1.6rem;
  }

  .game-card__status {
    margin-block-end: var(--space-2);
    color: var(--color-secondary);
    font-size: 0.8rem;
    font-weight: 800;
    text-transform: uppercase;
  }

  .roadmap {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
    gap: var(--space-6);
    padding: var(--space-6);
    border-radius: var(--radius-lg);
  }

  .roadmap ol {
    display: grid;
    gap: var(--space-3);
    margin: 0;
    padding-inline-start: var(--space-6);
  }

  @media (max-width: 56rem) {
    .site-header,
    .hero,
    .roadmap {
      grid-template-columns: 1fr;
    }

    .site-header {
      align-items: flex-start;
      border-radius: var(--radius-lg);
    }

    .nav {
      flex-wrap: wrap;
    }

    .hero {
      padding-block: var(--space-8);
    }

    .stats-grid,
    .games-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 36rem) {
    .page-shell {
      inline-size: min(100% - var(--space-4), 72rem);
    }

    .site-header,
    .brand,
    .hero__actions {
      align-items: stretch;
      flex-direction: column;
    }

    .button,
    .nav a {
      inline-size: 100%;
    }
  }
</style>
