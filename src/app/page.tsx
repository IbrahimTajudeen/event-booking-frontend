import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white">  
          <form className="p-5 shadow border-y-indigo-200 rounded-2xl">
              <fieldset>
                  <legend>Email:</legend>
                  <input type="email" className="w-100 p-2 border-0 outline-0 text-[0.89em]" required />
              </fieldset>
          </form>
      </div>
  );
}
