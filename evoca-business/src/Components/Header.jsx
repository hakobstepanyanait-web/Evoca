export default function Header() {
  return (
    <header className="bg-white text-[#222222]">
      <div className="max-w-[1260px] mx-auto px-6 pt-3 pb-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-6">
          <div className="text-gray-700 cursor-pointer">Անհատ</div>
          <div className="text-[#6200ea] font-semibold cursor-pointer">Բիզնես</div>
          <div className="text-gray-700 cursor-pointer">Ակնթարթային վճարումներ</div>
          <div className="text-gray-700 cursor-pointer">Մեր մասին</div>
          <div className="text-gray-700 cursor-pointer">Նորություններ</div>
          <div className="text-gray-700 cursor-pointer">Բլոգ</div>
          <div className="text-gray-700 cursor-pointer">Կարիերա</div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-5 text-[#6200ea] font-medium">
            <div className="cursor-pointer">Առցանց հայտեր ▾</div>
            <div className="cursor-pointer">Հետադարձ կապ ▾</div>
          </div>

          <div className="flex items-center gap-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
              alt="Location"
              className="w-4 h-4 object-contain cursor-pointer"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/471/471664.png"
              alt="Help"
              className="w-4 h-4 object-contain cursor-pointer"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png"
              alt="Language"
              className="w-4 h-4 object-contain cursor-pointer"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/54/54481.png"
              alt="Search"
              className="w-4 h-4 object-contain cursor-pointer"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png"
              alt="Menu"
              className="w-5 h-5 object-contain cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <div>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ZuSV_7oTaiiKY3_rFUbmE9w4N6O5nX3smw&s"
            alt="Evoca"
            className="h-7 w-auto object-contain cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-5 text-[13px] font-bold text-[#222222]">
          <div className="text-[#6200ea] cursor-pointer">Վարկեր</div>
          <div className="cursor-pointer">Լիզինգ</div>
          <div className="cursor-pointer">Հաշիվներ</div>
          <div className="cursor-pointer">Ավանդներ</div>
          <div className="cursor-pointer">Արժեթղթերի շուկա</div>
          <div className="cursor-pointer">Առևտրի ֆինանսավորում</div>
          <div className="cursor-pointer">Դիջիթալ</div>
          <div className="cursor-pointer">Այլ</div>
        </div>

        <div className="bg-[#6200ea] text-white text-xs font-semibold px-6 py-3 rounded-full cursor-pointer shrink-0">
          EvocaONLINE
        </div>
      </div>

      <div className="w-full bg-[#5a00e0]">
        <div className="max-w-[1260px] mx-auto px-6 flex items-center">
          <div className="bg-[#4600b3] text-white text-xs font-bold px-7 py-4 cursor-pointer">
            Բիզնես վարկեր
          </div>
        </div>
      </div>
    </header>
  )
}