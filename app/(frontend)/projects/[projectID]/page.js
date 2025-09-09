import React from 'react'


 export async function generateMetadata({ params }) {
   const { projectID } = params;
   return {
     title: `Project ${projectID}`,
     description: `Details about project ${projectID}`,
   };
 }

async function page({ params }) {
  console.log(await params) // print props to the console
  const { projectID } = params;
  console.log(projectID);
  return (
    <div>
      <h1>Project: {projectID}</h1>
    </div>
  )
}

export default page
