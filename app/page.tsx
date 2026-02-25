"use client";

import { useAction, useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import Image from "next/image";

export default function Home() {
  const response = useQuery(api.myFunctions.listNumbers, { count: 10 });
  const addNumber = useMutation(api.myFunctions.addNumber);
  const fetchNumber = useAction(api.myFunctions.myAction);

  return (
    <>
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-700 flex flex-row justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <Image src="/convex.svg" alt="Convex Logo" width={32} height={32} />
            <div className="w-px h-8 bg-slate-300 dark:bg-slate-600"></div>
            <Image
              src="/nextjs-icon-light-background.svg"
              alt="Next.js Logo"
              width={32}
              height={32}
              className="dark:hidden"
            />
            <Image
              src="/nextjs-icon-dark-background.svg"
              alt="Next.js Logo"
              width={32}
              height={32}
              className="hidden dark:block"
            />
          </div>
          <h1 className="font-semibold text-slate-800 dark:text-slate-200">
            Convex + Next.js
          </h1>
        </div>
      </header>
      <main className="p-8 flex flex-col gap-8">
        {response && response?.length !== 0 ? (
          <ul>
            {response.map((number, index) => (
              <li
                key={`${index}`}
                className="text-lg text-slate-700 dark:text-slate-300"
              >
                {number}
              </li>
            ))}
          </ul>
        ) : (
          <h2 className="text-lg text-slate-700 dark:text-slate-300">
            No numbers available
          </h2>
        )}
        
        <button onClick={() => addNumber({ value: Math.floor(Math.random() * 100) })} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Add Random Number
        </button>
        <button onClick={() => fetchNumber()} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Fetch number from api using convex useAction
        </button>
      </main>
    </>
  );
}
