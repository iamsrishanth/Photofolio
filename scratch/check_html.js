async function main() {
  const res = await fetch('https://lol.weblaze.in');
  const html = await res.text();
  const regex = /<img[^>]+>/g;
  let match;
  let count = 0;
  while ((match = regex.exec(html)) !== null) {
    count++;
    console.log(`[${count}]`, match[0]);
  }
}
main();
