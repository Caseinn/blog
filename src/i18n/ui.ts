/**
 * UI dictionaries.
 * Add new locales by adding a key to `messages` and to `SITE.locales` in
 * src/config.ts. All keys must exist for every locale (TypeScript enforces it).
 */

import type { Locale } from '../config';

export const messages = {
  en: {
    'site.skipToContent': 'Skip To Content',
    'nav.home': 'Home',
    'nav.posts': 'Posts',
    'nav.tags': 'Tags',
    'nav.categories': 'Categories',
    'nav.archives': 'Archives',
    'nav.about': 'About',
    'nav.search': 'Search',
    'nav.toggleMenu': 'Toggle Menu',

    'theme.toggle': 'Toggle Theme',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',

    'lang.switcher': 'Language',
    'lang.en': 'English',
    'lang.id': 'Indonesian',

    'post.publishedOn': 'Published On',
    'post.updatedOn': 'Updated On',
    'post.readingTime': 'Min Read',
    'post.toc': 'Table Of Contents',
    'post.tags': 'Tags',
    'post.categories': 'Categories',
    'post.previous': 'Previous',
    'post.next': 'Next',
    'post.comments': 'Comments',
    'post.commentsDisabled': 'Comments Are Disabled For This Post.',
    'post.commentsSetupTitle': 'Comments Need Configuration',
    'post.commentsSetupBody':
      'Giscus is enabled but not yet configured. Add the repository details below to start collecting comments.',
    'post.commentsSetupStep1':
      'Visit `giscus.app` and select your public GitHub repository (Discussions must be enabled).',
    'post.commentsSetupStep2':
      'Copy the generated `data-repo-id`, `data-category` and `data-category-id` values.',
    'post.commentsSetupStep3':
      'Set the `PUBLIC_GISCUS_ENABLED`, `PUBLIC_GISCUS_REPO`, `PUBLIC_GISCUS_REPO_ID`, `PUBLIC_GISCUS_CATEGORY` and `PUBLIC_GISCUS_CATEGORY_ID` env vars in your `.env` file.',
    'post.commentsSetupStep4':
      'Rebuild the site — this notice will be replaced by the live comments thread.',
    'post.commentsSetupDocs': 'Open giscus.app',
    'post.share': 'Share',
    'post.copyLink': 'Copy Link',
    'post.copied': 'Copied!',
    'post.author': 'Author',

    'list.allPosts': 'All Posts',
    'list.empty': 'No Posts Found.',
    'list.tagPosts': 'Posts Tagged',
    'list.categoryPosts': 'Posts In',
    'list.totalPosts': 'Posts',
    'list.totalPostsOne': 'Post',

    'pagination.previous': 'Previous Page',
    'pagination.next': 'Next Page',
    'pagination.page': 'Page',
    'pagination.of': 'Of',

    'panel.recentlyUpdated': 'Recently Updated',

    'archives.title': 'Archives',
    'archives.empty': 'No Posts Yet.',

    'tags.title': 'Tags',
    'tags.empty': 'No Tags Yet.',

    'categories.title': 'Categories',
    'categories.empty': 'No Categories Yet.',

    'search.title': 'Search',
    'search.placeholder': 'Search The Site',
    'search.openLabel': 'Open Search',
    'search.closeLabel': 'Close Search',
    'search.empty': 'No Results.',
    'search.loading': 'Loading Search…',
    'search.typeToStart': 'Type To Search…',
    'search.hintShortcut': 'Press Ctrl+K To Open Search',
    'search.searching': 'Searching…',
    'search.noResultsFor': 'No Results For',
    'search.resultsCount': 'Results',
    'search.resultsCountOne': 'Result',
    'search.hintNavigate': 'To Navigate',
    'search.hintSelect': 'To Open',
    'search.clearLabel': 'Clear',

    'code.copy': 'Copy',
    'code.copied': 'Copied',

    '404.title': 'Page Not Found',
    '404.description': 'The Page You Are Looking For Has Flown Away.',
    '404.cta': 'Back To Home',

    'footer.poweredBy': 'Powered By',
    'footer.theme': 'Theme',
    'footer.privacy': 'Privacy Policy',
    'footer.copyright': 'All Rights Reserved.',
  },

  id: {
    'site.skipToContent': 'Lewati Ke Konten',
    'nav.home': 'Beranda',
    'nav.posts': 'Artikel',
    'nav.tags': 'Tagar',
    'nav.categories': 'Kategori',
    'nav.archives': 'Arsip',
    'nav.about': 'Tentang',
    'nav.search': 'Cari',
    'nav.toggleMenu': 'Buka Menu',

    'theme.toggle': 'Ganti Tema',
    'theme.light': 'Terang',
    'theme.dark': 'Gelap',
    'theme.system': 'Sistem',

    'lang.switcher': 'Bahasa',
    'lang.en': 'Inggris',
    'lang.id': 'Indonesia',

    'post.publishedOn': 'Diterbitkan Pada',
    'post.updatedOn': 'Diperbarui Pada',
    'post.readingTime': 'Menit Baca',
    'post.toc': 'Daftar Isi',
    'post.tags': 'Tagar',
    'post.categories': 'Kategori',
    'post.previous': 'Sebelumnya',
    'post.next': 'Berikutnya',
    'post.comments': 'Komentar',
    'post.commentsDisabled': 'Komentar Dinonaktifkan Untuk Artikel Ini.',
    'post.commentsSetupTitle': 'Komentar Perlu Dikonfigurasi',
    'post.commentsSetupBody':
      'Giscus diaktifkan tetapi belum dikonfigurasi. Tambahkan detail repositori di bawah untuk mulai mengumpulkan komentar.',
    'post.commentsSetupStep1':
      'Kunjungi `giscus.app` dan pilih repositori GitHub publik Anda (Diskusi harus diaktifkan).',
    'post.commentsSetupStep2':
      'Salin nilai `data-repo-id`, `data-category`, dan `data-category-id` yang dihasilkan.',
    'post.commentsSetupStep3':
      'Tetapkan variabel lingkungan `PUBLIC_GISCUS_ENABLED`, `PUBLIC_GISCUS_REPO`, `PUBLIC_GISCUS_REPO_ID`, `PUBLIC_GISCUS_CATEGORY`, dan `PUBLIC_GISCUS_CATEGORY_ID` di file `.env` Anda.',
    'post.commentsSetupStep4':
      'Bangun ulang situs — pemberitahuan ini akan diganti dengan utas komentar langsung.',
    'post.commentsSetupDocs': 'Buka giscus.app',
    'post.share': 'Bagikan',
    'post.copyLink': 'Salin Tautan',
    'post.copied': 'Disalin!',
    'post.author': 'Penulis',

    'list.allPosts': 'Semua Artikel',
    'list.empty': 'Tidak Ada Artikel.',
    'list.tagPosts': 'Artikel Bertagar',
    'list.categoryPosts': 'Artikel Dalam',
    'list.totalPosts': 'Artikel',
    'list.totalPostsOne': 'Artikel',

    'pagination.previous': 'Halaman Sebelumnya',
    'pagination.next': 'Halaman Berikutnya',
    'pagination.page': 'Halaman',
    'pagination.of': 'Dari',

    'panel.recentlyUpdated': 'Baru Diperbarui',

    'archives.title': 'Arsip',
    'archives.empty': 'Belum Ada Artikel.',

    'tags.title': 'Tagar',
    'tags.empty': 'Belum Ada Tagar.',

    'categories.title': 'Kategori',
    'categories.empty': 'Belum Ada Kategori.',

    'search.title': 'Cari',
    'search.placeholder': 'Cari Di Situs',
    'search.openLabel': 'Buka Pencarian',
    'search.closeLabel': 'Tutup Pencarian',
    'search.empty': 'Tidak Ada Hasil.',
    'search.loading': 'Memuat Pencarian…',
    'search.typeToStart': 'Ketik Untuk Mencari…',
    'search.hintShortcut': 'Tekan Ctrl+K Untuk Membuka Pencarian',
    'search.searching': 'Mencari…',
    'search.noResultsFor': 'Tidak Ada Hasil Untuk',
    'search.resultsCount': 'Hasil',
    'search.resultsCountOne': 'Hasil',
    'search.hintNavigate': 'Untuk Navigasi',
    'search.hintSelect': 'Untuk Membuka',
    'search.clearLabel': 'Hapus',

    'code.copy': 'Salin',
    'code.copied': 'Disalin',

    '404.title': 'Halaman Tidak Ditemukan',
    '404.description': 'Halaman Yang Anda Cari Sudah Tidak Ada.',
    '404.cta': 'Kembali Ke Beranda',

    'footer.poweredBy': 'Dibuat Dengan',
    'footer.theme': 'Tema',
    'footer.privacy': 'Kebijakan Privasi',
    'footer.copyright': 'Hak Cipta Dilindungi.',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UIKey = keyof (typeof messages)['id'];
