// The Share button at the end of each post, like raiwet.ca's: opens the
// phone's share sheet, or copies the link where that isn't available.
document.querySelectorAll('[data-share]').forEach(button => {
  button.addEventListener('click', async () => {
    const data = { title: button.dataset.title, url: button.dataset.url };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); button.textContent = 'Link copied'; }
    } catch (err) {}  // closing the share sheet isn't an error worth showing
  });
});
