import React from 'react'
export const metadata = {
  title: "Comment Page",
  description: "This is the comment page description",
};
export default async function page({ params }) {
    console.log(await params);
  return (
    <div>
      <h1>Comment: {params.commentID}</h1>
    </div>
  )
}
