import React from 'react'



export
async function page({ params }) {
    const { filePath } = await params; // Logs the parameters received from the router.
  return (
    <div>
      <h1>File Path: /{filePath?.join('/')}</h1>
    </div>
  )
}

export default page
