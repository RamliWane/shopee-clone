import React from "react";
import { defaultProducts } from "@/lib/api.js";

export default function Card() {
    return (
        <div className="flex justify-center flex-wrap gap-2">
            {defaultProducts.map((item) => (

            <a
                key={item.id}
                href="#"
                className="block bg-white rounded-[10px] overflow-hidden w-[190px] cursor-pointer shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out"
            >
                <div className="bg-gray-50 h-[180px] flex items-center justify-center relative overflow-hidden">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain p-2"
                    />
                </div>

                <div className="p-[10px]">
                    <p className="text-[13px] text-gray-800 leading-snug line-clamp-2 mb-[6px]">
                        {item.name}
                    </p>
                    {item.discount && (
                        <p className="text-[11px] text-red-500 font-medium mb-[6px]">
                            {item.discount}
                        </p>
                    )}
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-[6px]">
                        <span className="text-yellow-400 text-xs">★</span>
                        <span>{item.rating.toFixed(1)}</span>
                        <span className="text-gray-300">•</span>
                        <span>{item.sold} terjual</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500">
                        {item.isOfficial && (
                            <span className="inline-flex items-center gap-[3px] bg-blue-50 text-blue-600 rounded px-[5px] py-[1px] text-[10px] font-medium">
                                ✓ Official
                            </span>
                        )}
                        <span className="truncate">{item.shop}</span>
                    </div>
                </div>
            </a>
            ))}
        </div>
    )
}