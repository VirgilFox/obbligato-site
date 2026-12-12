// Paddle checkout for the Buy buttons (Paddle Billing, Paddle.js v2).
// The client-side token is public by design: it can only open checkouts, never read data.
(function () {
  var PRICES = {
    ink: 'pri_01m9kxe5a10c0sknm9ag5m39mb',      // Obbligato Ink full version, $14.99
    windows: 'pri_01m9kxeq6kp25znfn9sesb69gz'   // Obbligato for Windows full version, $14.99
  };
  Paddle.Initialize({
    token: 'live_860ec361d5a805a4b8e98f0c83a',
    eventCallback: function (ev) {
      // Straight to the page that shows the licence key, which the activation server makes
      // the moment Paddle confirms the payment.
      if (ev.name === 'checkout.completed' && ev.data && ev.data.transaction_id) {
        window.location.href = 'thanks.html?txn=' + encodeURIComponent(ev.data.transaction_id);
      }
    }
  });
  window.obbligatoBuy = function (product) {
    var price = PRICES[product];
    if (!price) return;
    Paddle.Checkout.open({
      items: [{ priceId: price, quantity: 1 }],
      settings: { displayMode: 'overlay', theme: 'light', locale: 'en' }
    });
  };
  document.querySelectorAll('[data-buy]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); window.obbligatoBuy(b.getAttribute('data-buy')); });
  });
  // buy.html?product=ink|windows (what the apps' Buy buttons open) starts checkout at once.
  var m = /[?&]product=(ink|windows)/.exec(window.location.search);
  if (m && document.body.hasAttribute('data-autobuy')) window.obbligatoBuy(m[1]);
})();
