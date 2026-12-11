<script setup lang="ts">
import ProjectCard from './components/ProjectCard.vue';
import RecentPosts from './components/RecentPosts.vue';
</script>

<section class="home-intro mb-6">
  <img class="home-intro-avatar" src="/avatar.webp" width="400" height="400"
       alt="Timothy smiling in a selfie on a rocky coastline, with the sea behind him">
  <div class="home-intro-text">
  <h1 class="home-intro-title">Hey there!</h1>
  <p class="home-intro-lead">
    I'm a computer science researcher in machine learning and research software engineer.
    I also do some work with graph analytics and visualization.
    I'm interested in why and when deep learning works (its inductive biases),
    empirically investigating curious properties of neural networks, and
    effective visual analytics for data.
  </p>
  <p class="home-intro-lead">
    I also rank my favorite <a href="/lists/natparks">national parks</a>,
    <a href="/lists/cities">cities</a>, and
    <a href="/lists/beef">beef noodle spots</a>.
  </p>
  </div>
</section>

<h2 class="home-heading">What I'm currently working on</h2>

- a few machine learning research projects
- a visual analytic tool for interactively working with digitized maps
- a system for tracking one's learning progress in Chinese and annotating documents with contextual information

<h2 class="home-heading">Projects</h2>

<div class="columns is-multiline">
  <div class="column is-half">
    <ProjectCard
      title="Anchored UMAP"
      image="umap"
      alt="A 20 Newsgroups map with the Sports topic dragged upward, a dashed arrow tracing the move, and the move constraint shown as 98% satisfied"
      site="https://umap.timothylin.me">
      User-steerable data maps built on Parametric UMAP. You can pin, move, group or
      separate the topics, keyword sets and documents you care about, and they stay
      where you put them when the map is rebuilt or new data arrives. Everything else
      is free to move. Under active research.
    </ProjectCard>
  </div>
  <div class="column is-half">
    <ProjectCard
      title="Tong 通"
      image="tong"
      alt="Tong's reader in translation mode: a Chinese novel chapter with annotated words and entity tags beside an aligned English draft"
      site="https://tong.timothylin.me"
      repo="https://github.com/tmthyln/tong">
      A reading and study environment for Mandarin Chinese.
      Imported texts are annotated with the words and named entities they contain,
      aligned with draft translations, and measured against a personal vocabulary
      to gauge how hard a passage will be. A follow-on to my earlier
      <a href="https://github.com/JuliaCJK">JuliaCJK</a> packages, and under active development.
    </ProjectCard>
  </div>
  <div class="column is-half">
    <ProjectCard
      title="Sandcast"
      image="sandcast"
      alt="The Sandcast playground: a list of named datasets, a jq filter flattening nested penguin data, and the tool result as an agent would see it"
      site="https://sandcast.timothylin.me"
      repo="https://github.com/tmthyln/sandcast"
      npm="sandcast">
      A sandboxed data-manipulation tool for LLM agents that runs in the browser.
      Agents query named datasets in an <a href="https://alexzhang13.github.io/blog/2025/rlm/">RLM</a>-like
      fashion using a simulated shell, which includes tools they're already familiar with:
      SQL (DuckDB), jq, and other shell commands. Each result is saved as a new dataset,
      so they never run arbitrary code.
    </ProjectCard>
  </div>
  <div class="column is-half">
    <ProjectCard
      title="Minesweeper"
      image="minesweeper"
      alt="A hexagonal Expert Minesweeper board paused mid-game by the solver, with mine probabilities overlaid on the unopened cells"
      site="https://minesweeper.timothylin.me"
      repo="https://github.com/tmthyln/minesweeper">
      Minesweeper on square, hexagonal and triangular boards, with hints, live mine
      probabilities and solvers you can watch play. It's a web port of
      <a href="https://github.com/tmthyln/deepminesweeper">deepminesweeper</a>,
      an earlier Python project on how well computers (and learned agents) can play the game.
    </ProjectCard>
  </div>
  <div class="column is-half">
    <ProjectCard
      title="Iris"
      image="iris"
      alt="Iris's home view: subscribed blogs and podcasts, recent unread items, and the podcast player along the bottom"
      repo="https://github.com/tmthyln/iris">
      An RSS and podcast aggregator built to replace Google Podcasts and Feedly,
      self-hosted on Cloudflare Workers (or workerd locally).
      It tracks what has been read or listened to, keeps complete episode archives,
      and has a persistent playback queue. I use this as my feed aggregator, open sourced.
    </ProjectCard>
  </div>
</div>

<h3 class="home-subheading">Earlier work</h3>

<div class="columns is-multiline">
  <div class="column is-half">
    <div class="card">
      <div class="card-content">
        <h3 class="title is-5">JuliaCJK Packages</h3>
        <p>
          An open source suite of packages in the <a href="https://julialang.org/">Julia language</a> for working with the Chinese language, hosted under the <a href="https://github.com/JuliaCJK">JuliaCJK</a> organization on GitHub:
          <a href="https://github.com/JuliaCJK/ZhuyinPinyin.jl">ZhuyinPinyin.jl</a>,
          <a href="https://github.com/JuliaCJK/CEDICT.jl">CEDICT.jl</a>,
          <a href="https://github.com/JuliaCJK/CJKFrequencies.jl">CJKFrequencies.jl</a>,
          <a href="https://github.com/JuliaCJK/IDSGraphs.jl">IDSGraphs.jl</a>, and
          <a href="https://github.com/JuliaCJK/UnifiedChineseDictionary.jl">UnifiedChineseDictionary.jl</a>.
        </p>
        <p class="card-note">
          Some of these packages are more complete than others.
        </p>
      </div>
    </div>
  </div>
  <div class="column is-half">
    <div class="card">
      <div class="card-content">
        <h3 class="title is-5">Tabben</h3>
        <p>
          A benchmark for deep learning-based approaches to learning over tabular datasets,
          hosted under the <a href="https://github.com/TabbenBenchmark">TabbenBenchmark</a>
          organization on GitHub, with
          <a href="https://github.com/TabbenBenchmark/tabben">Python</a> and
          <a href="https://github.com/TabbenBenchmark/Tabben.jl">Julia</a> packages.
        </p>
      </div>
    </div>
  </div>
</div>

<h2 class="home-heading">Recent writing</h2>

<RecentPosts :count="3"/>
