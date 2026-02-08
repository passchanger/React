export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-3xl bg-white rounded-xl shadow-lg overflow-hidden">
        <h1 className="text-center text-3xl font-bold bg-red-200 py-4">
          WebPage in React
        </h1>

        <div className="p-6 space-y-4">
          <p className="text-gray-700  text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
            praesentium illum perferendis totam corporis hic, explicabo sequi?
            Error ullam provident sunt voluptas iure aperiam nesciunt, similique
            alias ea asperiores explicabo velit a nulla reiciendis quibusdam
            unde ad qui adipisci magni?
          </p>

          <div className="flex justify-center">
            <img
              src="https://preview.redd.it/d86e92mk69y51.png?width=640&crop=smart&auto=webp&s=5d0b086d01007604aed2e3ea538faf0c94cd1133"
              alt="React illustration"
              className="rounded-lg shadow-md w-full max-w-md hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
