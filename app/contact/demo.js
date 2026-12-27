// Contact page: open or closed right now, and the Google map on request.
export default function init(root) {
  const now = root.querySelector('#now'),
    [d, h] = new Date()
      .toLocaleString('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', hour12: false })
      .split(/,?\s+/),
    open = d != 'Sun' && +h >= 9 && +h < 18
  now.dataset.o = open ? 1 : 0
  now.lastElementChild.textContent = open
    ? 'Open now, until 6pm'
    : (d == 'Sat' && +h >= 18) || d == 'Sun'
      ? 'Closed now. Message us, we reply on Monday'
      : +h < 9
        ? 'Closed now. We open at 9am today'
        : 'Closed now. Message us, we reply tomorrow morning'

  // Google's map is about 1 MB of scripts, so it loads only when asked for
  root.querySelector('#mpb').onclick = () => {
    const f = document.createElement('iframe')
    f.src =
      'https://maps.google.com/maps?q=8CQQ%2BQXF%20Balbir%20Colony%2C%20Patiala%2C%20Punjab%20147001&z=16&output=embed'
    f.title = 'EaseBuilds Office Location Patiala'
    f.referrerPolicy = 'no-referrer-when-downgrade'
    root.querySelector('#mpv').replaceChildren(f)
  }
}
