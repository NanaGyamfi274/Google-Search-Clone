import SearchBox from '../components/SearchBox';


export default function Home() {
  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-5xl font-bold  mb-8"><span className='text-red-500'>G</span>oogle</h1>
      <SearchBox />
    </div>
  );
}
