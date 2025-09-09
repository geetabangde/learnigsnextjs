import React from 'react'
export const metadata = {
  title: "Service Page",
  description: "This is the service page description",
};
function page() {
  return (
    <div>
      <h1>Our Services</h1>
      <ul>
        <li>app services</li>
        <li>web services</li>
        <li>cloud services</li>
      </ul>
    </div>
  )
}

export default page
