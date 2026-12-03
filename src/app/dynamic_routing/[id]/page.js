import React from "react";

const page = async ({ params }) => {
  const { id } = await params;
  return (
    <div>
      <h1>Item ID: {id}</h1>
    </div>
  );
};

export default page;
