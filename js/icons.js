// ไอคอนลายเส้นวาดเอง (inline SVG เพื่อให้ใช้ได้ทั้ง file:// และตอนพิมพ์)
window.App = window.App || {};
(function (App) {
  const P = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.4 2 4 2s3-.5 4-2"/><path d="M9 9h.01M15 9h.01"/>',
    family: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 2.7-6 6-6s6 2 6 6"/><path d="M14.5 15c.7-.6 1.5-1 2.5-1 3 0 5 2 5 5"/>',
    health: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M12 11v5M9.5 13.5h5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
    umbrella: '<path d="M3 12a9 9 0 0118 0zM12 12v6a2.500 2.500 0 01-5 0"/>',
    piggy: '<path d="M5 11a7 6 0 0114 1l2 1v3l-2.500 1-1.500 3h-2.500l-.500-2h-3l-.500 2H8l-1-3c-1.500-1-2-2.500-2-6z"/><path d="M10 8h4M16.500 12h.01"/>',
    heart: '<path d="M12 20S3 15 3 9a4.500 4.500 0 019-2 4.500 4.500 0 019 2c0 6-9 11-9 11z"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
    bed: '<path d="M3 18V6M3 15h18v3M21 15v-3a3 3 0 00-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
    stethoscope: '<path d="M6 3v6a4 4 0 008 0V3M10 13v3a5 5 0 0010 0v-2"/><circle cx="20" cy="12" r="2"/>',
    bandage: '<rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M11 11h.01M13 13h.01M13 11h.01M11 13h.01"/>',
    wallet: '<path d="M3 7a2 2 0 012-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M16 13.500h.01"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'
  };
  App.icon = function (name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.shield) + '</svg>';
  };
})(window.App);
