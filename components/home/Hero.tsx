import dynamic from "next/dynamic";

const PronouncePawan = dynamic(() => import("../common/PronouncePawan"), {
  ssr: false,
  loading: () => <span className="h-6 w-6"></span>,
});

export function Hero() {
  return (
    <div className="relative mt-8 flex">
      <div className="not-prose flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="text-md text-gray-500">puh · vuhn ku · maar</span>
          <PronouncePawan />
        </div>
        <h1 className="not-prose text-6xl font-bold">पवन कुमार</h1>
        <p className="text-base text-blue-600">Software Engineer</p>
        <p className="text-base">Just another guy who edit text files for living.</p>
      </div>
      <div className="absolute right-[15vw] hidden md:block">
        <div className="absolute left-[50%] top-[50%] w-[200%] translate-x-[-50%] translate-y-[-50%] overflow-hidden">
          <img src="/images/mandala.svg" alt="" className="w-max animate-[spin_200s_infinite] opacity-50" />
        </div>
        <img src="/images/avatar.png" alt="" className="relative z-10 w-[300px]" />
      </div>
    </div>
  );
}
