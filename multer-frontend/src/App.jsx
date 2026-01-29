import axios from 'axios'
import React, { useState } from 'react'

const App = () => {
  const [image, setimage] = useState(null)
  const [uploadedData, setuploadedData] = useState('')
  console.log(image)

  // const formData = new FormData()
  const handleSendFile = async () => {
    const formData = new FormData()
    formData.append('image', image)
    console.log('form data ->', formData)

    try {
      let res = await axios.post('http://localhost:3000/getImg', formData)
      if (res) {
        setuploadedData(res.data)
        console.log(uploadedData)
      }
    } catch (error) {
      console.log("error in handleSendFile", error)
    }
  }
  return (
    <>
      <div className='m-10'>
        <h1 className='text-2xl underline font-semibold mb-8'>Upload Image</h1>
        <input onChange={(e) => setimage(e.target.files[0])} type="file" />

        <button onClick={handleSendFile} className='bg-zinc-500 px-3 py-1 text-white cursor-pointer rounded'>Send</button>

        <img
          height={200}
          src={uploadedData?.files?.[0]?.url}
          alt=""
        />

      </div>
    </>
  )
}

export default App
