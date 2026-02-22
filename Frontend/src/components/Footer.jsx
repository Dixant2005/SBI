import React from 'react';

export default function Footer() {
    return (
        <footer className="mt-auto">
            <div className="bg-[#333333] text-gray-300 py-6 text-xs border-b border-gray-600">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex space-x-2 items-center">
                            {/* Fake VeriSign Logo / Trust Seal */}
                            <div className="w-16 h-8 bg-black border border-gray-500 rounded flex items-center justify-center text-[10px] font-bold italic text-white">
                                VeriSign
                            </div>
                            <span>Secured by SSL</span>
                        </div>
                        <div className="text-center md:text-right">
                            <p>Site best viewed at 1024 x 768 resolution in Microsoft Edge 79+, Mozilla 96+, Google Chrome 97+</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-[#222222] text-[#888888] py-4 text-xs">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
                    <p>© State Bank of India (APM Id: Serv_Tran_552)</p>
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-white">Privacy Statement</a>
                        <a href="#" className="hover:text-white">Disclosure</a>
                        <a href="#" className="hover:text-white">Terms of Usage</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
