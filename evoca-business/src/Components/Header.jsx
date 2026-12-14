export default function Header() {
  return (
    <div className="min-h-screen bg-white text-[#222222]">
      {/* Վերին շերտ */}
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

      {/* Լոգոյի և նավիգացիայի շերտ */}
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

      {/* Մանուշակագույն ենթամենյուի շերտ */}
      <div className="w-full bg-[#5a00e0]">
        <div className="max-w-[1260px] mx-auto px-6 flex items-center">
          <div className="bg-[#4600b3] text-white text-xs font-bold px-7 py-4 cursor-pointer">
            Բիզնես վարկեր
          </div>
        </div>
      </div>

      {/* Բովանդակության հատված */}
      <div className="max-w-[1160px] mx-auto px-6 pt-6 pb-20">
        {/* Հղումների ուղի (Breadcrumb) */}
        <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-8">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1946/1946436.png"
            alt="Home"
            className="w-3.5 h-3.5 object-contain opacity-70"
          />
          <div>›</div>
          <div>Բիզնես</div>
          <div>›</div>
          <div>Վարկեր</div>
          <div>›</div>
          <div>Բիզնես վարկեր</div>
        </div>

        {/* Գլխագիր */}
        <div className="text-[36px] font-extrabold text-[#222222] mb-12">
          Բիզնես վարկեր
        </div>

        <div className="flex flex-col gap-14">
          {/* Քարտ 1 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/17721008940374/415x261.png" alt="Արագ բիզնես վարկ/վարկային գիծ" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 2 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/17749381045652/415x261.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Տեքստիլ ոլորտում հումքի ներմուծմանն ուղղված վարկ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Evocabank-ը տրամադրում է բիզնես վարկ՝ տեքստիլ հումքի ներմուծման համար։ Շտապեք դիմել, զարգացնել Ձեր բիզնեսը և դառնալ ոլորտում մրցունակ։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">36 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">500 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">8%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 3 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/17822121684763/415x261.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Բիզնես վարկերի վերաֆինանսավորում</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Տեղափոխեք Ձեր բիզնես վարկը Evocabank, ստացեք վարկի վերաֆինանսավորում և լրացուցիչ ֆինանսավորում՝ ավելի հարմար պայմաններով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">36-120 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">15-500 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">12%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 4 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/17848707149538/415x261.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 5 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/16148637167789/415x261.jpg" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Խոշոր և ՓՄՁ բիզնես վարկ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Զարգացրե'ք Ձեր բիզնեսը Evocabank-ի հետ փոխշահավետ պայմաններով:</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">4 մլրդ ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1">կամ համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">180</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">ամիս</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">8.2%-ից</div>
                  <div className="text-[11px] text-gray-500 mt-1">տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 6 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/1614870243661/415x261.jpg" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Evoca GO</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Օգտվեք Եվրոպական Ներդրումային Բանկի (ԵՆԲ) կողմից ֆինանսավորվող ծրագրի շրջանակներում վարկավորման փոխշահավետ հնարավորությունից:</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">500 մլն. ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1">Սահմանաչափ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">90 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Մարման ժամկետ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">10.5 % ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1">տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 7 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/16148681592638/415x261.jpg" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Վարկեր ԳՀՀ - Էներգաարդյունավետություն ՓՄՁ-ների համար ծրագիր</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Եթե Դուք ցանկանում եք ձեռք բերել ԷԱ սարքավորումներ և մեքենաներ կամ իրականացնել այլ Էներգաարդյունավետ ներդրումներ, այս վարկատեսակը Ձեզ համար է:</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">500 մլն. ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1">Սահմանաչափ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">5 տարի</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Մարման ժամկետ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9%-ից</div>
                  <div className="text-[11px] text-gray-500 mt-1">տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 8 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/loans/1/16142658362638/415x261.jpg" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Ավանդի գրավով ապահովված վարկ / վարկային սահմանաչափ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Մի՛ օգտագործեք կուտակված խնայողությունները․ Ձեր ֆինանսական խնդիրները կարգավորելու համար մենք ավելի շահավետ տարբերակ ունենք։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">ավանդի գումարի մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">95%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Սահմանաչափ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">պարտատոմսի գումարի մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">80%</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 9 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/credits/1/17104871588332/440x300.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 10 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/credits/1/17104871588332/440x300.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 11 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/credits/1/17104871588332/440x300.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 12 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/credits/1/17104871588332/440x300.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 13 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/credits/1/17104871588332/440x300.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>

          {/* Քարտ 14 */}
          <div className="flex items-center gap-12">
            <div className="w-[380px] shrink-0">
              <img src="https://www.evoca.am/images-cache/credits/1/17104871588332/440x300.png" alt="" className="w-full h-[230px] object-cover rounded-2xl bg-[#f4f5f9]" />
            </div>
            <div className="flex-1">
              <div className="text-[28px] font-extrabold text-[#222222] mb-3">Արագ բիզնես վարկ/վարկային գիծ</div>
              <div className="text-sm text-gray-600 leading-relaxed mb-8 max-w-[650px]">Արագ ֆինանսավորում Ձեր բիզնեսի զարգացման համար միայն երաշխավորությամբ և ցածր տոկոսադրույքով։</div>
              <div className="flex items-start gap-14 mb-8">
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">60 ամիս</div>
                  <div className="text-[11px] text-gray-500 mt-1">Ժամկետ</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 mb-1">Մինչև</div>
                  <div className="text-[30px] font-extrabold text-[#6200ea] leading-tight">30 մլն ֏</div>
                  <div className="text-[11px] text-gray-500 mt-1 leading-snug">Սահմանաչափ կամ<br />համարժեք արտարժույթ</div>
                </div>
                <div>
                  <div className="text-[28px] font-extrabold text-[#6200ea] leading-tight mt-4">9.22%-17.89%</div>
                  <div className="text-[11px] text-gray-500 mt-1">Տարեկան տոկոսադրույք</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#ece7fa] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer">
                <div>Մանրամասն</div>
                <div>›</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM TIMESTAMP BAR */}
      <div className="bg-white px-8 py-4 flex justify-end">
        <div className="text-xs text-gray-500">
          Թարմացվել է՝ 14/12/2026 10:41
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-white border-t border-gray-100">
        <div className="max-w-[1260px] mx-auto px-10 py-14 grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1.2fr_1fr_1.1fr] gap-10 text-xs">
          {/* Սյուն 1՝ Լոգո, հասցե, վերահսկում և ITA */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="mb-6">
                <img
                  src="data:image/png;base64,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"
                  alt="Evocabank logo"
                  className="h-7 w-auto object-contain"
                />
              </div>

              <div className="text-gray-600 leading-relaxed mb-5">
                ք. Երևան, 0010,
                <br />
                Հանրապետության 44/2
              </div>

              <div className="font-bold text-[#222222] leading-relaxed mb-4">
                Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից
              </div>

              <div className="text-[11px] text-gray-400 mb-6">
                1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ
              </div>

              <div className="inline-flex flex-col items-center text-gray-500">
                <img
                  src="https://www.evoca.am/img/temp/ita-logo.svg"
                  alt="ITA International Technical Alliance"
                  className="h-12 w-auto object-contain mb-1"
                />
                <div className="text-[9px] tracking-wider uppercase text-gray-400">
                  INTERNATIONAL TECHNICAL ALLIANCE
                </div>
              </div>
            </div>
          </div>

          {/* Սյուն 2՝ Բանկի մասին */}
          <div>
            <div className="text-sm font-bold text-[#222222] mb-5">
              Բանկի մասին
            </div>
            <div className="space-y-3 text-gray-600">
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Մեր մասին</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Ղեկավարություն</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Բաժնետերեր</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Հաշվետվություններ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Իրավական ակտեր</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Սակագներ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Օտարվող գույք</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Կառուցապատողներ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Գործընկեր ավտոսրահներ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Սակագների արխիվ</div>
            </div>
          </div>

          {/* Սյուն 3՝ Օգտակար հղումներ */}
          <div>
            <div className="text-sm font-bold text-[#222222] mb-5">
              Օգտակար հղումներ
            </div>
            <div className="space-y-3.5 text-gray-600">
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)
              </div>
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Հաճախորդի ռեզիդենտության չափանիշներ
              </div>
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Կարգավորում
              </div>
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Գաղտնիության քաղաքականություն
              </div>
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Ֆին. հաշտարար
              </div>
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Ֆինանսական հանցագործությունների կանխարգելում
              </div>
              <div className="leading-relaxed hover:text-[#6200ea] transition-colors cursor-pointer">
                Հղումներ Բանկի քարտապանների համար
              </div>
            </div>
          </div>

          {/* Սյուն 4՝ Այլ հղումներ */}
          <div>
            <div className="text-sm font-bold text-[#222222] mb-5">
              Այլ հղումներ
            </div>
            <div className="space-y-3 text-gray-600">
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">EvocaONLINE</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Պահատուփեր</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Հաճախ տրվող հարցեր</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Հայտարարություններ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Dibrary</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Բուկլետներ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Հետադարձ կապ</div>
              <div className="hover:text-[#6200ea] transition-colors cursor-pointer">Կայքի քարտեզ</div>
            </div>
          </div>

          {/* Սյուն 5՝ Սոց. ցանցեր, App Store / Google Play, կապ */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4 text-gray-400">
              <div className="flex items-center justify-center h-5 w-4 hover:opacity-80 transition-opacity cursor-pointer">
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Facebook"
                  className="h-4 w-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-center h-5 w-7 hover:opacity-80 transition-opacity cursor-pointer">
                <img
                  src="data:image/png;base64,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"
                  alt="Instagram"
                  className="h-4 w-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-center h-5 w-6 hover:opacity-80 transition-opacity cursor-pointer">
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKkAAACUCAMAAADf7/luAAAARVBMVEWAgID///98fHx0dHR5eXnj4+Otra3y8vLT09Pt7e3Ozs6FhYXCwsLp6en7+/uYmJi7u7vd3d2Ojo6zs7PIyMimpqaenp6S+jCsAAAFAUlEQVR4nO2c7ZKrIAyG/RZUUBS9/0s90Harltj2QBQ6w/trZ9viU6QxCSFJ+itKfAN8rUiKr0iKr0iKr0iKr0iKr0iKr0iKr0iKL2tSXitRxspS3ES0mr1u/7u/XJaMUf0RfiIp53ckQRrZDVM1L0vfj2PbtkmSaRUP5ab+Xrq9L0nUZ8ax75dlrqahkw0R9y/Av+B/S8qpIFKxLRosSXaXVde1Urb7cgpeoWtuSQR9y3tISsnUa7zH4JZc37Lf/mjHZSL0/0hrMif6C18tNdftTOqvSTnpT53ED7TZIqBlAJDWVeKP88aaVMC0mqRl4uG2v6hoy8+kZPQ7oXdlo/hEWrYhgCpUY1ZfSGkgoHpW6TtSPvtfo38qqnekjW+8nZpj0roP5d5rZX19SNqEc++1iuaQNKgp1ZN6RMrCmlI1qfSANLCbr0jJAekU1s1XpBNMWve+yQxtf/0bUjb6BjM0MpCU+OYCJEBSGdoyTXaPqQ3pEB5pNkCkfA6QtOIAaVgP/buypQZIaRDO/l7ZCJGWrW8uQBvPfyUVvqkgtQIgDdGcJgkBSKWDf3Ja9JVJgHSwJy3I0J7jhxUDQFrZXytnaTnnZ8zrxptaSRcHUv0LPSWZVcwAqYPhv5GmdTeiL4FNgLKSOpjT/GH12JRhs44AqcNw+dM+iwU5T9gCpA6zkW9ySKTHnVaTlCORpjWqxSpM0jpHIlVDTXhLoOAGKcUjVct1xrJYeW2QlpikKZetw3jboZlBKlBJFWuH4u+uQ59GqqxrheC4AKQEnTTlond2BnJhkLokpQ5I9aiu2Y786aCeTOpsXdcc6pPUxZF+Q5ryci4clgBA2p1EqiR6+ydB8XT6ryBNa2ntDFxMqp6AlaUVKLqLSRXrbLUEAFKHgO8r0pQ3NplkH6SK1SKo9ELKJosAyAMpl1bx4PW/KNsY+2pS++fUtaR0sn/2A5b/rOe+8n1cotXrSDkZncIUwEM5x+srXcPU3CQ9wedP+eAcnwA+P34cVdtZ0OtJhZMHbQ59Uryfshknow7E+wyTlHZYJXc5NUgR81IcMd8HZHvQcn3q0YmYQwUyaFj5UzblqAnU1CR1GG0lrXGyUaugnDRCnl/Fy9j7J1Ce32EyHqRiwbCgO4F7J4sjKT1jny9bAFKHgk5FyuUpe6eb0s6VdHIhFcg7Jn8C901dnH7sXainwL3oJrziDkUK7e//Ts3E79ShhFnbQwHS36mXCrIGbYZq0HhwhbKKdFMqu6lA7AIklSBpiAVTBCQN0Extj8lsSOnP1EmH9+PfHZLZVsm7+CinqJAHpGVwpOyAlAdzjOuurE0PSJ12JU7Qmjk3SGlYZw/25+P2Z86CKpTflsgbpCH5Uy9Hzl7PRobk+L8kEF/PmwZjU3e2FCLloSzVLv1AqmNU/6xZ1hhcwFnzBr809z9VjMTEgs7v08HnsXh1Sweo1wDcE0FMY4Ket/sSs5+MY+ZvSHWbiWosdO+Nq3gz3fujGKvDRhPvendwRoZpvvftUOsh+xMG13MsPdqtf8c0EPauecfnfii8pqUQj1Yo89I/eqG0uwuufUMMbd6jP9I+eqL0y/xoiiJESb9o6PJ/PWZ0E5eaUqb7uAjdUkbKruuGYZi0KlO3/6vX1buk1E1nhO7VwqhuN/NNuxZrUp+KpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPiKpPj6B5J7UEQKbmrtAAAAAElFTkSuQmCC"
                  alt="YouTube"
                  className="h-4 w-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-center h-5 w-5 hover:opacity-80 transition-opacity cursor-pointer">
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAJQAAACUCAMAAABC4vDmAAAARVBMVEWAgID///97e3urq6vs7Oz6+vqKioqPj494eHja2tqTk5OwsLC9vb3BwcG1tbW4uLjLy8vR0dH09PTg4OCcnJzm5ualpaUBYH8mAAAEQ0lEQVR4nO3c2ZacIBQFULyK4oAT6v9/akSrUg4XtLtl6ISTl6wVQ++gkUGARNvQZBRC5DJd17UyfE61pplTl38TX+RzZd0sWUuRBXJZ8vwTlp8kxJjQHYNsfj/yISUEgGkC34q+RELSgScoKh+AzX/uJsDINJ5QfU2ciV6ulB9QImNuSTIs7rcokTqupjUw9B+UJ6a5rlaVRPWZJ6a5ruIXisbemOa64iuqdQ3ZJR0livpz82Rgkqjcg5fBLklE6ORVRS1PFUlS14pDYKCk8+3ukTQhPr0P1oDwEZV7iGIBdTN+ojofUW1A3csd1HuYZAUkc42CNJYjR15P1rrMjOtRQErxGrz2wtaNvkBBIbajaWGnO6hHQdrvhvjRWNhQsUqDeo/CNrHS+dKiiDia7AwyWKNBNWdTFFl42nWoIsFQwnxHVYOCCjNFkfmnSoNiHY4qjd8/qNU1pUC15lGlGpXjqDygDmEKVOcUpXimuNPbp3glmG/+dKhzyyfTm395QqxpZtD7V7lFQUHPJhvdBG1NsfqkooOFDpUWRQg/mirzpEsUNLuHvY9tmK5QhAybjl5u497dQQEruqSfM7aFrSm/S5Qci6bFMBSpvdHoDZT9BNTdBNTdGEYdvrn7gGJk4p0YkyQZR9G11ZTe+5qvRxXnZLsLsvMFn15Exvt9g077tvgpCgqsj7fruiBjaP7+yy3S8Zl7+MMPUdllfwpBLf0IIDU65pf/qvZyRtAMCjLFSGiJuGpEjaBgUFXTq7IuehsmUDChT9N9lQEUTOgo6Auq51FNdm2SS0asojgyJ4lEN3fzPOpOPcloZr+fR92NZp7EHUozgnSHitRLDxyiepXJJUo9I+8Spfx4YRJF5yGsrsEZVS9QcyjRltMwxJp3aa/qWplCdQWsa2cZDKpuDFV9JjCDouVmIStAq1BVNlH9oRfHahylmmc2gaLx8bXI8AdL1SibQPHzq7pAm2mLKIqVhT5WFlFIRc1Vhb2wVK3f8yi89Ue/PtlDJRlWFjvOM9tF4Y2HY5RAy/o9KNX64OdRuZcotDjHqA4tC0dZe3kqUBVSVkAF1C0UPkYJqLsoaLxEna8MqIAKKCuo8wqVgPIRxX1E4euGvoZSL38LqIAKqP8QpV6P7g6l2+PwKCoOKBMozWaeby4B+FdRmg1iXqJIJheJHZLvUPn5ghJHTUhZqi8OV5sOneTXbmS1noC6Gz+3kXuJ8vIUAB9Rfp7BIQj6zddtxvmXbykosbKT6SthdUQ069DcBMYZ1ftydtgaGJZDsfApJWfJF9TVqmerWZYQyYPWPPoPuO50XI6kM78L+2YgXc46XA/v80QF6ToUeR1z2Lo+eXExFa8zId8HQo6DaxaQ99GLn6MzKb+518YQiWWfTS2bQ0ZpN6U/O0v028ePQjrlm+Hq9uRTeaJM13JeNc31YatPpCybpuK87cR+0d4ff0tG7tH+4kIAAAAASUVORK5CYII="
                  alt="LinkedIn"
                  className="h-4 w-auto object-contain"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="bg-black text-white rounded-md px-3 py-1.5 cursor-pointer">
                <div className="text-[8px] text-gray-300 leading-none">Download on the</div>
                <div className="text-xs font-semibold leading-tight mt-0.5">App Store</div>
              </div>
              <div className="bg-black text-white rounded-md px-3 py-1.5 cursor-pointer">
                <div className="text-[8px] text-gray-300 leading-none">GET IT ON</div>
                <div className="text-xs font-semibold leading-tight mt-0.5">Google Play</div>
              </div>
            </div>

            <div className="space-y-3.5 text-[#6200ea] font-medium pt-1">
              <div className="hover:underline leading-relaxed cursor-pointer">
                Բանկի հասցեները և աշխատաժամերը
              </div>
              <div className="hover:underline cursor-pointer">
                Կապ մեզ հետ
              </div>
              <div className="hover:underline cursor-pointer">
                +374 10 605555
              </div>
              <div className="hover:underline cursor-pointer">
                8444
              </div>
            </div>
          </div>
        </div>

        {/* Ներքևի իրավական ծանուցում և լոգոներ */}
        <div className="bg-[#f4f4f6] px-10 py-6">
          <div className="max-w-[1260px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-[10px] text-gray-500 leading-relaxed max-w-[650px]">
              Հարգելի՛ այցելու, Կայքի որևէ տեղեկատվության վերաբերյալ տարբեր լեզուներում անհամապատասխանություն, ինչպես նաև ռուսերեն և անգլերեն լեզուներում ոչ ամբողջական նյութ տեսնելու դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով։ «Էվոկաբանկ» ԲԲԸ-ն պատասխանատվություն չի կրում իր ինտերնետային կայքում հղված այլ անձանց ինտերնետային կայքերի բովանդակության ստուգության և արժանահավատության, այնտեղ տեղադրված գովազդների, ինչպես նաև երրորդ անձանց կողմից այդ կայքերում տեղադրված տեղեկատվության օգտագործման հնարավոր հետևանքների համար։
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <img src="https://www.evoca.am/img/temp/partners/partner-1.png" alt="Partner Logo 1" className="h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-2.png" alt="Partner Logo 2" className="h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-6.png" alt="fininfo" className="h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-3.png" alt="abcfinance.am" className="h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-3.png" alt="Partner Logo 5" className="h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-3.png" alt="arca" className="h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-7.png" alt="ACRA credit bureau" className="h-7 w-auto object-contain opacity-80" />
            </div>
          </div>
        </div>

        {/* Ներքևի աջ չաթի լողացող կոճակ */}
        <div className="fixed bottom-4 right-5 z-40 inline-flex items-center gap-2.5 bg-[#8f3dff] hover:bg-[#7b28f5] text-white text-xs font-semibold px-5 py-3 rounded-xl shadow-lg cursor-pointer transition-colors">
          <div>💬</div>
          <div>Գրեք մեզ, մենք օնլայն ենք !</div>
        </div>
      </div>
    </div>
  )
}