// Shows my live heart rate, such as "72", in every [data-heart-rate] element,
// today's steps in every [data-steps] element, and my GitHub commit count in every
// [data-commits] element, which keeps its text until a count arrives. The parent
// of a [data-steps] element is hidden while there is no step count:
//   <span data-heart-rate></span>
//   <span hidden>steps: <span data-steps></span></span>
//   <script src="/static/heartrate.js" defer></script>
(() => {
  const heartRates = document.querySelectorAll("[data-heart-rate]");
  const stepCounts = document.querySelectorAll("[data-steps]");
  const commitCounts = document.querySelectorAll("[data-commits]");
  if (!heartRates.length && !stepCounts.length && !commitCounts.length) return;

  const show = ({ bpm, steps, commits }) => {
    for (const el of heartRates) el.textContent = bpm ?? "offline";
    for (const el of stepCounts) {
      el.textContent = steps ?? "";
      el.parentElement.hidden = steps == null;
    }
    if (commits == null) return;
    for (const el of commitCounts) {
      el.textContent = commits;
      el.dataset.commits = "live"; // Stops commits.js replacing it with an older number.
    }
  };

  const connect = () => {
    const stream = new EventSource("https://hr.mbdalpha.dev/api/v1/stream");
    stream.onmessage = (event) => show(JSON.parse(event.data));
    stream.onerror = () => {
      show({});
      // Browsers retry dropped connections, but give up on HTTP errors.
      if (stream.readyState === EventSource.CLOSED) setTimeout(connect, 15000);
    };
  };

  show({});
  connect();
})();
