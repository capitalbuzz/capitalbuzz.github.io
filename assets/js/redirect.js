/* Old links: /#current and /#YYYY-MM-DD now live under /stocks/. Runs in <head> so the redirect is immediate. */
(function () {
  if (/^#(current|\d{4}-\d{2}-\d{2})$/.test(location.hash)) {
    location.replace("/stocks/" + location.hash);
  }
})();
