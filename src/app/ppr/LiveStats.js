export default async function LiveStats() {
  await new Promise((r) => setTimeout(r, 2000));

  const time = new Date().toLocaleTimeString();

  return <p>Live stats time: {time}</p>;
}
