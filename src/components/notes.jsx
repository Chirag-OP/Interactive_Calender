import { useState,useEffect } from "react"

export default function Notes(){
    const [text, setText] = useState(() => {
    return localStorage.getItem("notes") || "";
  });

  useEffect(() => {
    localStorage.setItem("notes", text);
  }, [text]);
    return(
        <div className="w-full flex h-auto p-2 md:max-w-sm md:h-full justify-center">
            <div className="space-y-2 p-4 w-full md:max-w-xs">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Write your notes..."
                    className="w-full p-2 resize-none outline-none  bg-gray-100 focus:ring-2 focus:ring-blue-400 rounded-xl md:h-40"
                />
            </div>
        </div>
    )
}