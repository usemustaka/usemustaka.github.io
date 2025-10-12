<template>
  <div>
    <UColorModeButton class="absolute top-4 end-4 z-1" />
    <UPageHero
      headline="Hi! We are Mustaka"
      title="Education Management Platform"
      description="A modular, real-time education management platform — attendance is the first powerful module. Built to serve schools, universities, and pesantrens with flexibility and scale."
      :links="[{
        label: 'Try Cloud',
        to: 'https://cloud.mustaka.id',
        target: '_blank',
        trailingIcon: 'i-lucide-arrow-right',
        size: 'xl'
      }, {
        label: 'Contact Us',
        to: 'mailto:info@sekeco.id',
        external: true,
        icon: 'i-simple-icons-github',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle'
      }]"
    >
      <template #headline>
        <AppLogo class="size-24 mx-auto" />
      </template>
    </UPageHero>

    <UPageSection
      id="features"
      title="Designed for modern educational institutions"
      description="From attendance to academic workflows — Mustaka provides modular, policy-driven features that adapt to your institution's needs."
      :features="[{
        icon: 'i-lucide-clipboard-check',
        title: 'Real-time attendance & scheduling',
        description: 'Dynamic rules, bulk operations, and integrations that make attendance flexible and accurate across devices.'
      }, {
        icon: 'i-lucide-user-check',
        title: 'Comprehensive student profiles',
        description: 'Centralized IDs, academic history, and status tracking for every student across terms and campuses.'
      }, {
        icon: 'i-lucide-layers',
        title: 'Multi-organization & campus support',
        description: 'Manage multiple schools, campuses, or programs from a single installation with isolated data scopes.'
      }, {
        icon: 'i-lucide-users',
        title: 'Role-based access & team workflows',
        description: 'Fine-grained permissions, team management, and approval flows for staff and administrators.'
      }, {
        icon: 'i-lucide-shield-check',
        title: 'Security & audit trails',
        description: 'Encryption-ready design, audit logs, and compliance-friendly controls to keep institutional data safe.'
      }, {
        icon: 'i-lucide-pie-chart',
        title: 'Extensible ecosystem',
        description: 'Plug-in modules for grading, notifications, integrations, and analytics to grow with your needs.'
      }]"
    />

    <UPageSection>
      <UPageCTA
        title="Ready to explore Mustaka?"
        description="Discover the roadmap, join the community, or try our cloud offering."
        variant="subtle"
        :links="[{
          label: 'Explore roadmap',
          to: 'https://volta.net/usemustaka/mustaka',
          target: '_blank',
          trailingIcon: 'i-lucide-arrow-right',
          color: 'neutral'
        }, {
          label: 'View repositories',
          to: 'https://github.com/usemustaka/mustaka',
          target: '_blank',
          icon: 'i-simple-icons-github',
          color: 'neutral',
          variant: 'outline'
        }]"
      />
    </UPageSection>
    <UFooter>
      <template #left>
        <p class="text-muted text-sm">
          Copyright © {{ new Date().getFullYear() }}
        </p>
      </template>
      <span class="text-sm text-dimmed">PT Sarwa Kalyana Cara</span>
      <template #right>
        <UButton
          icon="i-simple-icons-github"
          color="neutral"
          variant="ghost"
          to="https://github.com/usemustaka/mustaka"
          target="_blank"
          aria-label="GitHub"
        />
        <UButton
          icon="i-lucide-globe"
          color="neutral"
          variant="ghost"
          to="https://sekeco.com"
          target="_blank"
          aria-label="GitHub"
        />
      </template>
    </UFooter>
  </div>
</template>
