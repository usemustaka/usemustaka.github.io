<script setup>
useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'id'
  }
})

const title = 'Mustaka - Modular education management platform — attendance is the first powerful module. Built to serve schools, universities, and pesantrens with flexibility and scale'
const description = 'Mustaka is an open-source, flexible, and extensible education management platform designed for schools, universities, and pesantrens. This repository serves as the landing page for the Mustaka project — the canonical place to learn what Mustaka is, why it exists, and where to find the full roadmap and project repositories.'

useSeoMeta({
  title,
  description,
  ogImage: '/og-image.jpg',
  twitterImage: '/og-image.jpg',
  ogTitle: title,
  ogDescription: description
})
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
