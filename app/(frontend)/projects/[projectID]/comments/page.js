import React from 'react'

export const metadata = {
  title: "Comments Page",
  description: "This is the comments page description",
};
async function page({ params }) {
    console.log(await params) // print props to the console
    const { projectID } = await params;
    console.log(projectID);
  return (
    <div>
      <h1>comments</h1>
    </div>
  )
}

export default page
