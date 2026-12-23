/* auth.js — نسخة تجريبية: مفيش كود موظفين ومفيش قفل.
   بيسيب نفس الدوال اللي الصفحات بتنادي عليها عشان الكود يشتغل زي ما هو. */
(function () {
  function did() {
    var k = 'att_device_id', v = '';
    try { v = localStorage.getItem(k) || ''; } catch (e) {}
    if (!v) {
      v = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(k, v); } catch (e) {}
    }
    return v;
  }
  window.attStaff = {
    get: function () { return 'demo'; },
    set: function () {},
    qs: function () { return '&did=' + encodeURIComponent(did()); },
    did: did,
    prompt: function () {},
    handle: function () { return false; }
  };
})();
