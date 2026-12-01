// Menu bertingkat: item yang punya `children` jadi dropdown (desktop) / accordion (mobile).
// Link "/#..." = bagian di halaman utama (tetap jalan walau dibuka dari halaman lain).
const aplikasiMenu = {
  name: "Aplikasi",
  link: "/#aplikasi",
  children: [
    { name: "Gratis", link: "/#gratis" },
    { name: "Berbayar", link: "/#berbayar" },
  ],
};

export const navItems = [
  { name: "Tentang", link: "/#tentang" },
  aplikasiMenu,
  { name: "Kontak", link: "/#kontak" },
];

export const mobileGroups = [
  {
    label: "Menu",
    items: [
      { name: "Beranda", link: "/" },
      { name: "Tentang", link: "/#tentang" },
      aplikasiMenu,
      { name: "Kontak", link: "/#kontak" },
    ],
  },
];
