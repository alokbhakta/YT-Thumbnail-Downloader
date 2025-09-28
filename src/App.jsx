import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import 'animate.css';
import getYouTubeID from 'get-youtube-id';
import { toast, ToastContainer } from 'react-toastify';

function App() {
  const urlModel = [
    {
      width:120,
      height:90,
      url:"https://img.youtube.com/vi/",
      filename:"default.jpg"
    },
    {
      width:320,
      height:180,
      url:"https://img.youtube.com/vi/",
      filename:"mqdefault.jpg"
    },
    {
      width:480,
      height:360,
      url:"https://img.youtube.com/vi/",
      filename:"hqdefault.jpg"
    },
    {
      width:640,
      height:480,
      url:"https://img.youtube.com/vi/",
      filename:"sddefault.jpg"
    },
    {
      width:1280,
      height:720,
      url:"https://img.youtube.com/vi/",
      filename:"maxresdefault.jpg"
    }
  ]

  const [url, setUrl] = useState('');
  const [modelSize, setModelSize] = useState([]);
  const [isUrl, setIsUrl] = useState(false);

  const download = (url)=>{
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.download = `${Date.now()}.jpg`;
    a.click();
    a.remove();
  }

  const copyUrl = (url)=>{
    navigator.clipboard.writeText(url);
    toast.success("Copied successfully !",{autoClose: 1500});
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
    const urlId = getYouTubeID(url)
    if(urlId){
      const NewModel = urlModel.map((item)=>{
        return{
          ...item,
          url: `${item.url}${urlId}/${item.filename}`
        }
      })
      setModelSize(NewModel);
      setIsUrl(true);
    }
    else{
      toast.error("❌It is Not a Youtube Url❌")
    }
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400">
  {/* Header */}
  <div className="w-full text-center p-4 bg-gradient-to-r from-red-600 to-pink-500 rounded-b-3xl shadow-lg">
    <h1 className="animate__animated animate__fadeInDown text-white font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-wide">
      YouTube Thumbnail Downloader
    </h1>
    <p className="text-white/80 mt-1 text-sm sm:text-base">
      Paste a YouTube link and get all available thumbnail sizes instantly
    </p>
  </div>

  {/* Form */}
  <form
    onSubmit={handleSubmit}
    className="w-full xs:w-[90%] sm:w-[70%] md:w-[60%] lg:w-[50%] mx-auto flex justify-center mt-6 shadow-lg rounded-xl overflow-hidden"
  >
    <input
      onChange={(e) => setUrl(e.target.value)}
      className="w-[75%] xs:w-[70%] bg-white px-3 py-2 text-sm sm:text-base outline-none"
      type="url"
      placeholder="Enter YouTube URL"
    />
    <button className="w-[25%] xs:w-[30%] bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold cursor-pointer transition hover:opacity-90 flex items-center justify-center gap-1">
      Search
      <i className="ri-search-line"></i>
    </button>
  </form>

  {/* Info Section */}
  {!isUrl && (
    <div className="w-full h-[250px] sm:h-[300px] flex justify-center items-center px-3 text-center">
      <p className="text-lg sm:text-2xl md:text-3xl font-medium text-gray-700">
        Paste a YouTube URL above and click on the{" "}
        <span className="text-sky-600 font-bold">Search</span> button 🚀
      </p>
    </div>
  )}

  {/* Results Grid */}
  <div className="w-[90%] sm:w-[80%] mx-auto min-h-full grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-8">
    {modelSize.map((item, index) => (
      <div
        key={index}
        className="flex flex-col gap-3 bg-white rounded-2xl shadow-lg hover:scale-[1.02] transition duration-200"
      >
        <img
          className="w-full h-[220px] sm:h-[250px] rounded-t-2xl object-cover"
          src={item.url}
          alt="thumbnail"
        />

        <div className="flex justify-around items-center px-2 py-3">
          <h1 className="text-sm sm:text-base md:text-lg font-semibold text-gray-700">
            {item.width}×{item.height}
          </h1>

          <button
            onClick={() => download(item.url)}
            className="bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 rounded-lg text-sm sm:text-base flex items-center gap-1"
          >
            <i className="ri-download-line"></i> Download
          </button>

          <button
            onClick={() => copyUrl(item.url)}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm sm:text-base flex items-center gap-1"
          >
            <i className="ri-file-copy-line"></i> Copy
          </button>
        </div>
      </div>
    ))}
  </div>

  <ToastContainer />
</div>
  )
}

export default App
