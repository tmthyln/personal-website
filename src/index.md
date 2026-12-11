<script setup lang="ts">
import RecentPosts from './components/RecentPosts.vue';
</script>

<section class="home-intro mb-6">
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
</section>

<h2 class="home-heading">What I'm currently working on</h2>

- a few machine learning research projects
- a visual analytic tool for interactively working with digitized maps
- a system for tracking one's learning progress in Chinese and annotating documents with contextual information

<h2 class="home-heading">What I've worked on in the past</h2>

<div class="columns is-multiline">
  <div class="column is-half">
    <div class="card">
      <div class="card-content">
        <h3 class="title is-5">JuliaCJK Packages</h3>
        <p>
          An open source suite of packages in the <a href="https://julialang.org/">Julia language</a> for working with the Chinese language, hosted under the JuliaCJK group on GitHub:
          <a href="https://github.com/JuliaCJK/ZhuyinPinyin.jl">ZhuyinPinyin.jl</a>,
          <a href="https://github.com/JuliaCJK/CEDICT.jl">CEDICT.jl</a>,
          <a href="https://github.com/JuliaCJK/CJKFrequencies.jl">CJKFrequencies.jl</a>,
          <a href="https://github.com/JuliaCJK/IDSGraphs.jl">IDSGraphs.jl</a>, and
          <a href="https://github.com/JuliaCJK/UnifiedChineseDictionary.jl">UnifiedChineseDictionary.jl</a>.
        </p>
      </div>
    </div>
  </div>
  <div class="column is-half">
    <div class="card">
      <div class="card-content">
        <h3 class="title is-5">Tabular DL Benchmark</h3>
        <p>
          A benchmark for deep learning-based approaches to learning over tabular datasets.
        </p>
      </div>
    </div>
  </div>
</div>

<h2 class="home-heading">Recent writing</h2>

<RecentPosts :count="3"/>
