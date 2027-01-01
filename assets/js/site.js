const SITE_CONFIG = {
  supabaseUrl: "https://xltfknosateyzoguvsnz.supabase.co",
  supabaseKey: "sb_publishable_K51L8bzfYc2rl94sPHxGAQ_YqoOlgSc"
};
const siteDb = window.supabase?.createClient(SITE_CONFIG.supabaseUrl, SITE_CONFIG.supabaseKey) || null;

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
  });
});
