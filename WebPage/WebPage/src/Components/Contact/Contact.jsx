export default function Contact() {
  return (
    <div className=" min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 space-y-4 ">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Contact
        </h2>
        <div className="flex flex-col text-left">
          <label className="text-gray-600 mb-1">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none "
          />
        </div>
        <div className="flex flex-col text-left">
          <label className="text-gray-600 mb-1">Email</label>
          <input
            type="text"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none"
          />
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Submit
        </button>
      </form>
    </div>
  );
}
