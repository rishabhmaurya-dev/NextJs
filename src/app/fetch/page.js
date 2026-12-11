const page = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  console.log(res);
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  const posts = await res.json();

  return (
    <>
      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </>
  );
};

export default page;
  