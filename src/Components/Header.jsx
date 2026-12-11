import { MapPin, HelpCircle, Globe, Search, AlignRight } from "lucide-react"

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-12 py-5">
        
        <div className="flex items-center justify-between">
          <nav className="flex items-center gap-7">
            <p className="text-purple-700 text-base font-medium cursor-pointer whitespace-nowrap">Անհատ</p>
            <p className="text-gray-700 hover:text-purple-700 transition font-medium text-base cursor-pointer whitespace-nowrap">Բիզնես</p>
            <p className="text-gray-700 hover:text-purple-700 transition font-medium text-base cursor-pointer whitespace-nowrap">Ակնթարթային վճարումներ</p>
            <p className="text-gray-700 hover:text-purple-700 transition font-medium text-base cursor-pointer whitespace-nowrap">Մեր մասին</p>
            <p className="text-gray-700 hover:text-purple-700 transition font-medium text-base cursor-pointer whitespace-nowrap">Նորություններ</p>
            <p className="text-gray-700 hover:text-purple-700 transition font-medium text-base cursor-pointer whitespace-nowrap">Բլոգ</p>
            <p className="text-gray-700 hover:text-purple-700 transition font-medium text-base cursor-pointer whitespace-nowrap">Կարիերա</p>
          </nav>

          <div className="flex items-center gap-10">
            <div className="flex items-center gap-7">
              <div className="flex items-center gap-1 text-purple-700 text-base font-medium cursor-pointer whitespace-nowrap hover:opacity-80">
                <span>Առցանց հայտեր ↓</span>
              </div>
              <div className="flex items-center gap-1 text-purple-700 text-base font-medium cursor-pointer whitespace-nowrap hover:opacity-80">
                <span>Հետադարձ կապ ↓</span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-black">
              <MapPin className="w-6 h-6 cursor-pointer hover:text-purple-700 transition" />
              <HelpCircle className="w-6 h-6 cursor-pointer hover:text-purple-700 transition" />
              <Globe className="w-6 h-6 cursor-pointer hover:text-purple-700 transition" />
              <Search className="w-6 h-6 cursor-pointer hover:text-purple-700 transition" />
              <AlignRight className="w-7 h-7 cursor-pointer hover:text-purple-700 transition" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-7">
          <div className="flex items-center gap-12">
            <img
              className="w-64 h-auto object-contain cursor-pointer"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBPRKEaKNxOGwSoG1hf6GxblNua6QZdrQxfhF3OAGA_w&s=10"
              alt="Evoca logo"
            />
            
            <nav className="flex items-center gap-8 font-semibold text-slate-800">
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">Քարտեր</p>
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">Վարկեր</p>
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">Ավանդներ</p>
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">Հաշիվներ</p>
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">Փոխանցումներ</p>
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">Արժեթղթեր</p>
              <p className="cursor-pointer text-[17px] hover:text-purple-700 transition whitespace-nowrap">EvocaSALARY</p>
            </nav>
          </div>

          <button className="bg-purple-700 hover:bg-purple-800 transition text-white font-medium text-base px-7 py-3.5 rounded-full cursor-pointer whitespace-nowrap shadow-sm">
            EvocaOnline
          </button>
        </div>
        <div className="bg-gray-400" max-w-100 h-50px>
          <img src="" alt="" srcset="" />
        </div>

      </div>
    </header>
  )
}