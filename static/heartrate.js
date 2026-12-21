// Shows my live heart rate, such as "72 bpm", in every [data-heart-rate] element:
//   <span data-heart-rate></span>
//   <script src="/static/heartrate.js" defer></script>
(() => {
  const elements = document.querySelectorAll("[data-heart-rate]");
  if (!elements.length) return;

  const show = (bpm) => {
    for (const el of elements) el.textContent = bpm ? `${bpm} bpm` : "offline";
  };

  const connect = () => {
    const stream = new EventSource("https://hr.mbdalpha.dev/api/v1/stream");
    stream.onmessage = (event) => show(JSON.parse(event.data).bpm);
    stream.onerror = () => {
      show(null);
      // Browsers retry dropped connections, but give up on HTTP errors.
      if (stream.readyState === EventSource.CLOSED) setTimeout(connect, 15000);
    };
  };

  show(null);
  connect();
})();
