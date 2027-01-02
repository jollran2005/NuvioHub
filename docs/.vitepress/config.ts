import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'NuvioHub',
  description: 'The definitive open-source megathread and directory for debrid streaming, Stremio, Nuvio, and media setups.',
  head: [
    // Legacy browser fallback (.ico)
    ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    // Modern high-res PNG for desktop browser tabs
    ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' }],
    // iOS Home Screen Icon
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    // Android Home Screen / Web Manifest
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    // Synchronously apply saved AMOLED mode before render to prevent flash
    [
      'script',
      {},
      `(() => {
        try {
          if (localStorage.getItem('nuvio-amoled') === 'true' && localStorage.getItem('vitepress-theme-appearance') !== 'light') {
            document.documentElement.classList.add('amoled');
          }
        } catch (e) {}
      })();`
    ],
    // GoatCounter Analytics
    [
      'script',
      {
        'data-goatcounter': 'https://nuviohub.goatcounter.com/count',
        async: '',
        src: '//gc.zgo.at/count.js'
      }
    ]
  ],

  base: '/',
  cleanUrls: true,
  lastUpdated: true,

  // Generate sitemap.xml at build time so search engines and AI crawlers
  // can discover every page. lastUpdated provides the <lastmod> dates.
  sitemap: {
    hostname: 'https://nuviohub.pages.dev',
    transformItems: (items) =>
      // Keep the archive of removed/unrecommended resources out of the sitemap
      items.filter((item) => item.url.replace(/^\//, '') !== 'removed')
  },

  themeConfig: {
    logo: '⚡',
    siteTitle: 'NuvioHub',
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3],
      label: 'On this page'
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Contribute', link: '/contribute' }
    ],
    sidebar: [
      {
        items: [
          { text: '💡 Contribute', link: '/contribute' }
        ]
      },
      {
        text: 'Wiki',
        items: [
          { text: '📱 Apps & Forks', link: '/core-apps' },
          { text: '🧩 Add-ons & Plugins', link: '/addons' },
          { text: '🛠️ Tools & Utilities', link: '/tools-utilities' },
          { text: '⚡ Debrid & Usenet', link: '/debrid-services' },
          { text: '📚 Community Guides', link: '/guides' },
          { text: '📖 Glossary', link: '/glossary' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/jollran2005/NuvioHub' },
      { icon: 'discord', link: 'https://discord.gg/SYACcFKN8a' },
      { icon: 'reddit', link: 'https://www.reddit.com/r/NuvioHub/' },
      { icon: 'kofi', link: 'https://ko-fi.com/jollran' }
    ],
    footer: {
      message: 'Credit to the teams behind <a href="https://nuvio.tv/">Nuvio</a> & <a href="https://fmhy.net/">FMHY</a>',
      copyright: `© ${new Date().getFullYear()} NuvioHub` + '<br> This site does not host any files.',
    }
  }
})