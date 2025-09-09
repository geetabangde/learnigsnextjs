import React from 'react'


export const metadata = {
  title: "S% | Home Page",
  description: "This is the home page description",
};
async function Home({ searchParams, Params }) {
  console.log(await searchParams) // print props to the console
  console.log(await Params) // print props to the console
  
  return (
    <>
      {/* home page */}
      <main>
        <h1>hello</h1>
      </main>
    </>
  )
}

export default Home