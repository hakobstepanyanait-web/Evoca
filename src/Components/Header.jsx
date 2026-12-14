import { useState } from "react"
import { MapPin, HelpCircle, Globe, Search, AlignRight, ChevronDown, ChevronUp, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Star, MessageSquare } from "lucide-react"

export default function EvocaPage() {
  const [activeTab, setActiveTab] = useState("loan")
  const [loanAmount, setLoanAmount] = useState(0)
  const [loanMonths, setLoanMonths] = useState(1)
  const [interestRate, setInterestRate] = useState(1)
  const [repaymentType, setRepaymentType] = useState("differentiated")
  const [depositAmount, setDepositAmount] = useState(100000)
  const [depositMonths, setDepositMonths] = useState(12)
  const [resultText, setResultText] = useState("")

  // Արժույթների բաժնի վիճակները
  const [rateTab, setRateTab] = useState("cash")
  const [haveCurrency, setHaveCurrency] = useState("AMD")
  const [wantCurrency, setWantCurrency] = useState("USD")

  // Ակնարկների սլայդերի վիճակը
  const [activeTestimonial, setActiveTestimonial] = useState(4)

  // Կորպուսների նկարները և մեջի նկարները
  const laptopBodySrc = "https://www.evoca.am/img/macbook.png"
  const laptopInnerSrc = "https://www.evoca.am/images-cache/banners/1/16170067683633/485x304.jpg"
  const phoneBodySrc = "https://www.evoca.am/img/iPhone.png"
  const phoneInnerSrc = "https://www.evoca.am/images-cache/banners/1/16153622710205/140x300.jpg"

  const currencyRates = [
    { code: "USD", flag: "🇺🇸", buy: 357, sell: 361 },
    { code: "EUR", flag: "🇪🇺", buy: 384, sell: 394 },
    { code: "RUB", flag: "🇷🇺", buy: 4.17, sell: 4.35 },
  ]

  const testimonials = [
    {
      quotePrefix: "Բանկ, որն իր ծառայությունների արագությամբ ու թվային լուծումներով միշտ քայլ է պահում ժամանակի հետ՝ ",
      highlight: "Evocabank",
      quoteSuffix: "-ը դարձավ իմ ամենօրյա ընտրությունը:",
      author: "Արմեն Պետրոսյան",
      role: "ՏՏ ոլորտի մասնագետ, բլոգեր",
    },
    {
      quotePrefix: "Հարմարավետ հավելված, արագ սպասարկում և թափանցիկ պայմաններ. ",
      highlight: "Evocabank",
      quoteSuffix: "-ի հետ աշխատելը միշտ հեշտ ու վստահելի է:",
      author: "Մարիամ Գրիգորյան",
      role: "Ձեռներեց, բրենդի հիմնադիր",
    },
    {
      quotePrefix: "Նորարար գաղափարներն ու մարդակենտրոն մոտեցումը ",
      highlight: "Evocabank",
      quoteSuffix: "-ին առանձնացնում են հայկական բանկային շուկայում:",
      author: "Դավիթ Սարգսյան",
      role: "Մարքեթինգի խորհրդատու",
    },
    {
      quotePrefix: "Առանց ավելորդ քաշքշուկների, օնլայն ու արագ՝ ",
      highlight: "Evocabank",
      quoteSuffix: "-ը խնայում է ամենակարևոր ռեսուրսը՝ ժամանակը:",
      author: "Նարե Հակոբյան",
      role: "Բովանդակության ստեղծող",
    },
    {
      quotePrefix: "Բանկ, որ իր ռեբրենդինգի շքեղ միջոցառմամբ ու աշխատանքային ձևաչափով բանկային ոլորտում ամրապնդեց որակ և ճաշակ թելադրեց. ",
      highlight: "Evocabank",
      quoteSuffix: "-ն առաջին իսկ վայրկյանից ստիպեց նորովի և ժամանակակից հայացքով",
      author: "Կամո Թովմասյան",
      role: "KAMOBLOG մեդիա-հարթակի հիմնադիր, influencer",
    },
  ]

  const currentTestimonial = testimonials[activeTestimonial] || testimonials[4]

  const aboutLinks = [
    "Մեր մասին",
    "Ղեկավարություն",
    "Բաժնետերեր",
    "Հաշվետվություններ",
    "Իրավական ակտեր",
    "Սակագներ",
    "Օտարվող գույք",
    "Կառուցապատողներ",
    "Գործընկեր ավտոսրահներ",
    "Սակագների արխիվ",
  ]

  const usefulLinks = [
    "Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)",
    "Հաճախորդի ռեզիդենտության չափանիշներ",
    "Կարգավորում",
    "Գաղտնիության քաղաքականություն",
    "Ֆին. հաշտարար",
    "Ֆինանսական հանցագործությունների կանխարգելում",
    "Հղումներ Բանկի քարտապանների համար",
  ]

  const otherLinks = [
    "EvocaONLINE",
    "Պահատուփեր",
    "Հաճախ տրվող հարցեր",
    "Հայտարարություններ",
    "Dibrary",
    "Բուկլետներ",
    "Հետադարձ կապ",
    "Կայքի քարտեզ",
  ]

  const getRateValue = (code, side) => {
    if (code === "AMD") return 1
    const found = currencyRates.find((item) => item.code === code)
    if (!found) return 1
    return side === "buy" ? found.buy : found.sell
  }

  const convertedPreview = ((1 * getRateValue(haveCurrency, "buy")) / getRateValue(wantCurrency, "sell")).toFixed(4)

  const cards = [
    {
      tag: "Թվային քարտեր",
      title: "Evoca Digital քարտ",
      description:
        "Evoca Digital քարտն արդեն հասանելի է EvocaTOUCH հավելվածով: Ակտիվացրու այն հիմա և ընտրիր քո սիրելի դիզայնը:",
    },
    {
      tag: "Նվեր քարտեր",
      title: "Evoca Gift Card",
      description:
        "Գնիր Evoca Gift Card, և լավագույն նվերը կլինի քոնը: Քարտը հարմար է բոլոր առիթների համար:",
    },
    {
      tag: "Նոր հավելված",
      title: "EvocaTOUCH 2",
      description:
        "EvocaTOUCH-ը պարզապես բանկային հավելված չէ. վստահ ենք՝ այն քեզ համար դառնալու է ապրելակերպ:",
    },
    {
      tag: "Օնլայն վճարումներ",
      title: "Արագ online վճարումներ",
      description:
        "Կատարիր քո ընթացիկ վճարումները Evocabank-ի online տերմինալի միջոցով՝ պարզ և արագ: Այն հասանելի է 24/7:",
    },
  ]

  const getPercent = (val, min, max) => {
    if (max === min) return 0
    return Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100))
  }

  const handleCalculate = () => {
    if (activeTab === "loan") {
      const r = interestRate / 100 / 12
      if (!loanAmount || loanAmount <= 0) {
        setResultText("Մոտավոր ամսական վճար՝ 0 AMD")
        return
      }
      if (repaymentType === "annuity") {
        const monthly = (loanAmount * r) / (1 - Math.pow(1 + r, -loanMonths))
        setResultText(`Մոտավոր ամսական վճար (Անուիտետ)՝ ${Math.round(monthly).toLocaleString()} AMD`)
      } else {
        const principalPart = loanAmount / loanMonths
        const firstMonthInterest = loanAmount * r
        const firstPayment = principalPart + firstMonthInterest
        setResultText(`Առաջին ամսվա մոտավոր վճար (Հավասարաչափ)՝ ${Math.round(firstPayment).toLocaleString()} AMD`)
      }
    } else {
      const rate = 0.09
      const profit = (depositAmount * rate * depositMonths) / 12
      setResultText(`Մոտավոր եկամուտ ժամկետի վերջում՝ ${Math.round(profit).toLocaleString()} AMD`)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="px-6 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-5">
            <p className="text-purple-700 text-sm font-medium cursor-pointer">Անհատ</p>
            <p className="font-medium text-sm cursor-pointer hover:text-purple-700">Բիզնես</p>
            <p className="font-medium text-sm cursor-pointer hover:text-purple-700">Ակնթարթային վճարումներ</p>
            <p className="font-medium text-sm cursor-pointer hover:text-purple-700">Մեր մասին</p>
            <p className="font-medium text-sm cursor-pointer hover:text-purple-700">Նորություններ</p>
            <p className="font-medium text-sm cursor-pointer hover:text-purple-700">Բլոգ</p>
            <p className="font-medium text-sm cursor-pointer hover:text-purple-700">Կարիերա</p>
          </div>

          <div className="flex items-center gap-6 ml-14 text-purple-700 text-sm font-medium">
            <div className="flex items-center gap-1 cursor-pointer">
              <span>Առցանց հայտեր</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <span>Հետադարձ կապ</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          <div className="flex items-center gap-5 ml-10 text-black">
            <MapPin className="w-5 h-5 cursor-pointer hover:text-purple-700" />
            <HelpCircle className="w-5 h-5 cursor-pointer hover:text-purple-700" />
            <Globe className="w-5 h-5 cursor-pointer hover:text-purple-700" />
            <Search className="w-5 h-5 cursor-pointer hover:text-purple-700" />
            <AlignRight className="w-6 h-6 cursor-pointer hover:text-purple-700" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 mt-6">
          <img
            className="w-44 h-auto object-contain cursor-pointer"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ZuSV_7oTaiiKY3_rFUbmE9w4N6O5nX3smw&s"
            alt="Evoca logo"
          />

          <div className="flex items-center gap-6 font-semibold text-slate-800">
            <p className="cursor-pointer text-base hover:text-purple-700">Վարկեր</p>
            <p className="cursor-pointer text-base hover:text-purple-700">Քարտեր</p>
            <p className="cursor-pointer text-base hover:text-purple-700">Ավանդներ</p>
            <p className="cursor-pointer text-base hover:text-purple-700">Հաշիվներ</p>
            <p className="cursor-pointer text-base hover:text-purple-700">Փոխանցումներ</p>
            <p className="cursor-pointer text-base hover:text-purple-700">Արժեթղթեր</p>
            <p className="cursor-pointer text-base hover:text-purple-700">EvocaSALARY</p>
            <p className="cursor-pointer text-base hover:text-purple-700">EvocaTOUCH</p>
          </div>

          <div className="ml-6 bg-purple-700 text-white px-5 py-2.5 rounded-full">
            <button className="text-sm font-medium cursor-pointer">EvocaONLINE</button>
          </div>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="relative bg-[#1b0b3b] text-white rounded-bl-[120px] px-10 py-14 overflow-hidden">
        <div className="flex items-center justify-between px-8">
          <div className="max-w-lg z-10">
            <h1 className="text-5xl font-bold mb-5">Evoca Gift Card</h1>
            <p className="text-xl text-gray-200 mb-9">Լավագույն նվերը նրա համար:</p>
            <button className="bg-white text-[#1b0b3b] font-semibold text-base px-8 py-3.5 rounded-full cursor-pointer">
              Ձեռք բեր հիմա
            </button>
          </div>

          <div className="relative flex items-center justify-center mr-10">
            <div className="absolute w-96 h-96 bg-purple-700/40 rounded-full blur-3xl"></div>
            <img
              src="https://www.evoca.am/images-cache/sliders/1/17968069291678/22c35163f05e12609fa22c331d9fb4fc-577x486.png"
              alt="Evoca Gift Card"
              className="relative z-10 w-[450px] h-auto object-contain rounded-3xl"
              style={{
                maskImage: "radial-gradient(circle, black 68%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(circle, black 68%, transparent 100%)",
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-5 mt-8 text-white/80 z-10 relative">
          <ArrowLeft className="w-5 h-5 cursor-pointer hover:text-white" />
          <div className="flex items-center gap-3">
            {[...Array(11)].map((_, i) => (
              <span
                key={i}
                className={`rounded-full cursor-pointer ${
                  i === 0 ? "w-2.5 h-2.5 bg-white" : "w-1.5 h-1.5 bg-white/40"
                }`}
              />
            ))}
          </div>
          <ArrowRight className="w-5 h-5 cursor-pointer hover:text-white" />
        </div>
      </section>

      {/* BIOMETRIC SECTION */}
      <section className="bg-white px-10 py-20">
        <div className="flex items-center justify-center gap-20">
          <div className="relative flex items-center justify-center w-[460px] h-[480px]">
            <svg viewBox="0 0 400 380" className="absolute w-[420px] h-[400px] top-12">
              <path
                d="M 40,20 L 360,20 C 385,20 395,45 382,67 L 222,345 C 210,367 190,367 178,345 L 18,67 C 5,45 15,20 40,20 Z"
                fill="#6200ea"
              />
            </svg>

            <img
              src="https://www.evoca.am/img/temp/biometric/face3.png"
              alt="Biometric Identification"
              className="relative z-10 w-[390px] h-auto object-contain -mt-4"
            />
          </div>

          <div className="max-w-xl">
            <h2 className="text-4xl font-bold text-[#222222] leading-tight mb-5">
              Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Սկանավորի՛ր QR կոդը, ներբեռնի՛ր EvocaTOUCH <br /> հարմարավետ հավելվածը, ստեղծի՛ր քո հաշիվը և <br /> ստացիր քարտ
            </p>

            <div className="flex items-end gap-12">
              <img
                src="https://www.evoca.am/img/biometric-section-QR-Code.png"
                alt="EvocaTOUCH QR Code"
                className="w-52 h-52 object-contain"
              />

              <button className="bg-[#6200ea] text-white font-semibold text-base px-10 py-3.5 rounded-full cursor-pointer">
                Իմանալ ավելին
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BEST OF EVOCABANK */}
      <section className="relative bg-[#6200ea] rounded-tl-[260px] px-10 py-20 text-white overflow-hidden">
        <div className="flex items-center justify-center gap-12 relative z-10">
          <div className="relative w-[420px] flex items-center justify-center shrink-0">
            <div
              className="absolute w-[360px] h-[360px] rounded-full opacity-30"
              style={{
                backgroundImage: "radial-gradient(#e9d5ff 2px, transparent 2px)",
                backgroundSize: "14px 14px",
              }}
            />
            <img
              src="https://www.evoca.am/img/statue-1.png"
              alt="Evocabank Statue"
              className="relative z-10 w-[420px] h-auto object-contain rounded-3xl"
            />
          </div>

          <div className="w-[820px]">
            <h2 className="text-4xl font-bold mb-8">Լավագույնը Evocabank-ից</h2>

            <div className="grid grid-cols-2 gap-6">
              {cards.map((card, index) => (
                <div key={index} className="bg-white text-black rounded-2xl p-7 min-h-[230px]">
                  <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full mb-4">
                    {card.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#222222] mb-3">{card.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CARDS SHOWCASE SECTION (ARCA CLASSIC) */}
      <section className="bg-[#f4f6fc] px-10 py-24">
        <div className="flex items-center justify-center gap-20">
          <div className="flex flex-col items-center gap-7">
            <ChevronUp className="w-6 h-6 text-[#6200ea] cursor-pointer" />

            <div className="flex flex-col items-center gap-2 cursor-pointer">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD-OcQKHJUuYU3DflVOWRBO36F9YoRmkIwBW-9QsRTMQ&s=10"
                alt="Mastercard World Digital"
                className="w-40 h-24 object-contain rounded-xl shadow-sm"
              />
              <p className="text-xs font-semibold text-gray-700">Mastercard World Digital</p>
            </div>

            <div className="flex flex-col items-center gap-2 cursor-pointer">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXJKKNzuWNsuQG4gnYfu_yh0Nd7Ivr1PGzpp3zhvlPxg&s=10"
                alt="Digital Gift Card"
                className="w-40 h-24 object-contain rounded-xl shadow-sm"
              />
              <p className="text-xs font-semibold text-gray-700">Visa Digital</p>
            </div>

            <div className="flex flex-col items-center gap-2 cursor-pointer">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVqwAIErhnEW7dVoVu9ciY9g1M6J_7u2-BjCkqwriKJw&s=10"
                alt="Mastercard Gold"
                className="w-40 h-24 object-contain rounded-xl shadow-sm"
              />
              <p className="text-xs font-semibold text-gray-700">Visa Clasic</p>
            </div>

            <ChevronDown className="w-6 h-6 text-[#6200ea] cursor-pointer" />
          </div>

          <div className="flex flex-col items-center">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwKl8QEDEimsoXqgNiomcS0zU7gAwxggPcBdY4p5W-KQ&s=10"
              alt="Arca Classic"
              className="w-[410px] h-auto object-contain rounded-2xl shadow-xl"
            />
            <div className="w-80 h-3 bg-gray-300/70 rounded-full blur-sm mt-7"></div>
          </div>

          <div className="max-w-md">
            <h2 className="text-3xl font-bold text-[#222222] mb-5">Arca Classic</h2>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Ձեռք բեր <span className="text-[#6200ea] font-semibold">ArCa Classic</span> քարտը և կատարիր քո գործարքները մեր նորաոճ քարտի օգնությամբ:
            </p>

            <p className="text-sm text-gray-600 leading-relaxed mb-8">
              Ընդամենը մեկ հպում <span className="text-[#6200ea] font-semibold">EvocaTOUCH</span> հավելվածում և վերջ: Քարտը կարող ես ստանալ նույնիսկ առանց Բանկ այցելելու՝ հավելվածում նշելով առաքման տարբերակը: <span className="text-[#6200ea] font-semibold">Evocabank</span>-ը մշտապես հոգում է քո հարմարավետության մասին:
            </p>

            <button className="bg-[#6200ea] text-white font-semibold text-sm px-12 py-3.5 rounded-full cursor-pointer">
              Մանրամասն
            </button>
          </div>
        </div>
      </section>

      {/* CALCULATORS SECTION */}
      <section className="bg-white px-10 py-20">
        <div className="w-[860px] mx-auto">
          <h2 className="text-[34px] font-bold text-[#222222] mb-6">Հաշվիչներ</h2>

          {/* Ներդիրներ (Վարկ / Ավանդ) */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setActiveTab("loan")
                setResultText("")
              }}
              className={`px-7 py-3 rounded-t-xl text-sm font-semibold cursor-pointer ${
                activeTab === "loan"
                  ? "bg-white text-[#222222] shadow-[0_-4px_16px_rgba(124,58,237,0.08)]"
                  : "text-gray-500 hover:text-[#222222]"
              }`}
            >
              Վարկ
            </button>
            <button
              onClick={() => {
                setActiveTab("deposit")
                setResultText("")
              }}
              className={`px-7 py-3 rounded-t-xl text-sm font-semibold cursor-pointer ${
                activeTab === "deposit"
                  ? "bg-white text-[#222222] shadow-[0_-4px_16px_rgba(124,58,237,0.08)]"
                  : "text-gray-500 hover:text-[#222222]"
              }`}
            >
              Ավանդ
            </button>
          </div>

          {/* Հաշվիչի քարտ */}
          <div className="bg-white rounded-2xl rounded-tl-none px-10 py-9 shadow-[0_8px_30px_rgba(124,58,237,0.09)]">
            {activeTab === "loan" ? (
              <div className="grid grid-cols-2 gap-x-8 gap-y-7">
                {/* Վարկի գումար */}
                <div>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Վարկի գումար</span>
                      <input
                        type="number"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
                        className="text-right font-bold text-base text-[#222222] w-40 outline-none bg-transparent"
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={50000000}
                      step={50000}
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="absolute inset-x-0 -bottom-[2px] w-full h-2 opacity-0 cursor-pointer z-20"
                    />
                    <div
                      className="absolute -bottom-[6px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-[#6200ea] pointer-events-none"
                      style={{
                        left: `calc(${getPercent(loanAmount, 0, 50000000)}% - 5px)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>0</span>
                    <span>50000000</span>
                  </div>
                </div>

                {/* Ժամկետ */}
                <div>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Ժամկետ</span>
                      <div className="flex items-center gap-1 font-bold text-base text-[#222222]">
                        <input
                          type="number"
                          min={1}
                          max={1200}
                          value={loanMonths}
                          onChange={(e) => setLoanMonths(Math.max(1, Number(e.target.value)))}
                          className="text-right w-14 outline-none bg-transparent"
                        />
                        <span>ամիս</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={1200}
                      value={loanMonths}
                      onChange={(e) => setLoanMonths(Number(e.target.value))}
                      className="absolute inset-x-0 -bottom-[2px] w-full h-2 opacity-0 cursor-pointer z-20"
                    />
                    <div
                      className="absolute -bottom-[6px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-[#6200ea] pointer-events-none"
                      style={{
                        left: `calc(${getPercent(loanMonths, 1, 1200)}% - 5px)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>1 ամիս</span>
                    <span>1200 ամիս</span>
                  </div>
                </div>

                {/* Տարեկան տոկոսադրույք */}
                <div>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Տարեկան տոկոսադրույք</span>
                      <div className="flex items-center gap-1 font-bold text-base text-[#222222]">
                        <input
                          type="number"
                          min={1}
                          max={36}
                          value={interestRate}
                          onChange={(e) => setInterestRate(Math.max(1, Number(e.target.value)))}
                          className="text-right w-10 outline-none bg-transparent"
                        />
                        <span>%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={36}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="absolute inset-x-0 -bottom-[2px] w-full h-2 opacity-0 cursor-pointer z-20"
                    />
                    <div
                      className="absolute -bottom-[6px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-[#6200ea] pointer-events-none"
                      style={{
                        left: `calc(${getPercent(interestRate, 1, 36)}% - 5px)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>1 %</span>
                    <span>36 %</span>
                  </div>
                </div>

                {/* Մարման ձև */}
                <div className="flex flex-col justify-center pl-2">
                  <p className="text-[11px] text-gray-500 mb-3">Մարման ձև</p>
                  <div className="flex items-center gap-12">
                    <button
                      type="button"
                      onClick={() => setRepaymentType("differentiated")}
                      className="flex items-center gap-3 cursor-pointer text-sm font-bold text-[#222222]"
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          repaymentType === "differentiated"
                            ? "border-[5px] border-[#6200ea] bg-white"
                            : "border border-gray-300 bg-white"
                        }`}
                      />
                      <span>Հավասարաչափ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRepaymentType("annuity")}
                      className="flex items-center gap-3 cursor-pointer text-sm font-bold text-[#222222]"
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          repaymentType === "annuity"
                            ? "border-[5px] border-[#6200ea] bg-white"
                            : "border border-gray-300 bg-white"
                        }`}
                      />
                      <span>Անուիտետ</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-8 gap-y-7">
                {/* Ավանդի գումար */}
                <div>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Ավանդի գումար</span>
                      <input
                        type="number"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(Math.max(0, Number(e.target.value)))}
                        className="text-right font-bold text-base text-[#222222] w-40 outline-none bg-transparent"
                      />
                    </div>
                    <input
                      type="range"
                      min={50000}
                      max={50000000}
                      step={50000}
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(Number(e.target.value))}
                      className="absolute inset-x-0 -bottom-[2px] w-full h-2 opacity-0 cursor-pointer z-20"
                    />
                    <div
                      className="absolute -bottom-[6px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-[#6200ea] pointer-events-none"
                      style={{
                        left: `calc(${getPercent(depositAmount, 50000, 50000000)}% - 5px)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>50000</span>
                    <span>50000000</span>
                  </div>
                </div>

                {/* Ավանդի ժամկետ */}
                <div>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Ժամկետ</span>
                      <div className="flex items-center gap-1 font-bold text-base text-[#222222]">
                        <input
                          type="number"
                          min={1}
                          max={60}
                          value={depositMonths}
                          onChange={(e) => setDepositMonths(Math.max(1, Number(e.target.value)))}
                          className="text-right w-14 outline-none bg-transparent"
                        />
                        <span>ամիս</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={60}
                      value={depositMonths}
                      onChange={(e) => setDepositMonths(Number(e.target.value))}
                      className="absolute inset-x-0 -bottom-[2px] w-full h-2 opacity-0 cursor-pointer z-20"
                    />
                    <div
                      className="absolute -bottom-[6px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-[#6200ea] pointer-events-none"
                      style={{
                        left: `calc(${getPercent(depositMonths, 1, 60)}% - 5px)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-400 mt-2">
                    <span>1 ամիս</span>
                    <span>60 ամիս</span>
                  </div>
                </div>
              </div>
            )}

            {/* Ներքևի ծանուցում և Հաշվել կոճակ */}
            <div className="flex items-center justify-between mt-9">
              <div>
                <p className="text-[11px] text-gray-500">
                  Բոլոր հաշվարկները կրում են մոտավոր բնույթ և չեն հանդիսանում հրապարակային առաջարկ:
                </p>
                {resultText && (
                  <p className="text-sm font-bold text-[#6200ea] mt-2">{resultText}</p>
                )}
              </div>

              <button
                onClick={handleCalculate}
                className="bg-[#6200ea] hover:bg-[#5000c2] text-white font-semibold text-sm px-11 py-3 rounded-full cursor-pointer"
              >
                Հաշվել
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ONLINE AND MOBILE BANKING SECTION */}
      <section className="relative bg-[#6200ea] rounded-tl-[190px] px-10 py-20 text-white overflow-hidden">
        <div className="flex items-center justify-center gap-16">
          <div className="flex items-end gap-5">
            <div className="relative w-[490px] h-[300px] flex items-center justify-center">
              <img
                src={laptopBodySrc}
                alt="Laptop Body"
                className="relative z-10 w-full h-full object-contain select-none pointer-events-none"
              />
              <div className="absolute z-20 top-[5%] left-[7.5%] w-[78%] h-[81%] overflow-hidden flex items-center justify-center">
                {laptopInnerSrc ? (
                  <img
                    src={laptopInnerSrc}
                    alt="Laptop Inner"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full" />
                )}
              </div>
            </div>

            <div className="relative w-[155px] h-[310px] flex items-center justify-center">
              <img
                src={phoneBodySrc}
                alt="Phone Body"
                className="relative z-20 w-full h-full object-contain select-none pointer-events-none"
              />
              <div className="absolute z-10 top-[15%] left-[8%] w-[63%] h-[70%] rounded-[20px] overflow-hidden flex items-center justify-center">
                {phoneInnerSrc ? (
                  <img
                    src={phoneInnerSrc}
                    alt="Phone Inner"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full" />
                )}
              </div>
            </div>
          </div>

          <div className="max-w-md">
            <h2 className="text-[34px] font-bold leading-tight mb-5">
              Օնլայն և մոբայլ բանկինգ
            </h2>

            <p className="text-sm text-purple-100 leading-relaxed mb-7">
              Evocabank-ը արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է, որն առանձնանում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ կիրառմամբ:
            </p>

            <div className="flex items-center gap-5">
              <img
                src="https://www.evoca.am/img/biometric-section-QR-Code.png"
                alt="Evoca Mobile QR"
                className="w-24 h-24 bg-white p-1.5 rounded-md object-contain shrink-0"
              />

              <div>
                <p className="text-xs text-purple-100 mb-3">Ներբեռնել հավելվածները՝</p>
                <div className="flex items-center gap-3">
                  <div className="bg-black border border-white/25 rounded-lg px-3.5 py-2 cursor-pointer">
                    <p className="text-[9px] text-gray-300 leading-none">Download on the</p>
                    <p className="text-xs font-semibold text-white mt-0.5">App Store</p>
                  </div>

                  <div className="bg-black border border-white/25 rounded-lg px-3.5 py-2 cursor-pointer">
                    <p className="text-[9px] text-gray-300 leading-none">GET IT ON</p>
                    <p className="text-xs font-semibold text-white mt-0.5">Google Play</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="relative bg-white px-10 py-24 overflow-hidden">
        <div className="max-w-[1260px] mx-auto flex items-center justify-between gap-10">
          <div className="max-w-[330px] shrink-0 z-10">
            <h2 className="text-[34px] font-bold text-[#222222] leading-tight mb-5">
              Գործընկերներ
            </h2>

            <p className="text-[13px] text-gray-600 leading-[1.75] mb-7">
              Դարձե՛ք Evocabank-ի Գործընկեր և եկե՛ք միասին գնանք դեպի գունեղ նոր իրականություն: Դառնալով Evoca ընտանիքի անդամ՝ Դուք մուտք կգործեք ժամանակակից և յուրահատուկ աշխարհ: Մենք մշտապես բաց ենք հետաքրքիր առաջարկների ու համագործակցությունների համար:
            </p>

            <button
              type="button"
              className="inline-flex items-center gap-2 bg-[#f3efff] hover:bg-[#e9e2ff] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer transition-colors"
            >
              <span>Բոլոր գործընկերները</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative flex items-center justify-center w-[220px] h-[250px] -mr-20 shrink-0 z-20 pointer-events-none">
            <div
              className="w-[205px] h-[205px] rounded-full"
              style={{
                backgroundImage: "radial-gradient(#facc15 2px, transparent 2px)",
                backgroundSize: "10px 10px",
              }}
            />

            {/* 1. Ձեռքի նկարի img */}
            <img
              src="https://www.evoca.am/img/hand.png"
              alt="Partner Hand"
              className="absolute -bottom-6 left-10 w-[155px] h-auto object-contain select-none"
            />
          </div>

          <div className="flex-1 flex items-center bg-[#f6f5fb] h-[165px] pl-16 pr-6 rounded-sm relative z-10">
            <ChevronLeft className="w-5 h-5 text-[#6200ea] cursor-pointer mr-4 shrink-0" />

            <div className="flex-1 grid grid-cols-3 items-center">
              <div className="flex items-center justify-center h-20 px-4 border-r border-gray-200">
                {/* 2. Գործընկեր 1 img */}
                <img src="https://www.evoca.am/images-cache/partners/1/17104032198171/185x80_grayscale.png" alt="Partner 1" className="max-h-14 w-auto object-contain" />
              </div>

              <div className="flex items-center justify-center h-20 px-4 border-r border-gray-200">
                {/* 3. Գործընկեր 2 img */}
                <img src="https://www.evoca.am/images-cache/partners/1/17072192635138/185x80_grayscale.png" alt="Partner 2" className="max-h-14 w-auto object-contain" />
              </div>

              <div className="flex items-center justify-center h-20 px-4">
                {/* 4. Գործընկեր 3 img */}
                <img src="https://www.evoca.am/images-cache/partners/1/16104583322099/185x80_grayscale.png" alt="Partner 3" className="max-h-14 w-auto object-contain" />
              </div>
            </div>

            <ChevronRight className="w-5 h-5 text-[#6200ea] cursor-pointer ml-4 shrink-0" />
          </div>
        </div>
      </section>

      {/* LATEST NEWS SECTION */}
      <section className="relative bg-[#eef1f9] rounded-tl-[190px] px-10 py-20 overflow-hidden">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-[32px] font-bold text-[#222222]">
              Վերջին նորությունները
            </h2>

            <button
              type="button"
              className="inline-flex items-center gap-2 bg-[#e2def7] hover:bg-[#d7d1f5] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer transition-colors"
            >
              <span>Բոլոր նորությունները</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-7">
            {/* Նորություն 1 */}
            <article className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(31,41,55,0.06)] flex flex-col">
              <div className="h-52 w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17969885898033/439x320.png"
                  alt="News 1"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className="w-[2px] h-3.5 bg-green-500 inline-block"></span>
                    <span>Կենսակերպ</span>
                  </div>

                  <h3 className="text-[15px] font-bold text-[#222222] leading-snug mb-6">
                    Evocabank-ի 350+ աշխատակից ավարտել է AI գրագիտության...
                  </h3>
                </div>

                <span className="text-xs text-gray-400">20.10.2026</span>
              </div>
            </article>

            {/* Նորություն 2 */}
            <article className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(31,41,55,0.06)] flex flex-col">
              <div className="h-52 w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17961257371195/439x320.png"
                  alt="News 2"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className="w-[2px] h-3.5 bg-[#6200ea] inline-block"></span>
                    <span>Բանկային</span>
                  </div>

                  <h3 className="text-[15px] font-bold text-[#222222] leading-snug mb-6">
                    Evocabank-ը և EIB-ն ստորագրել են 20 մլն եվրոյի պայմանագիր
                  </h3>
                </div>

                <span className="text-xs text-gray-400">01.12.2026</span>
              </div>
            </article>

            {/* Նորություն 3 */}
            <article className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(31,41,55,0.06)] flex flex-col">
              <div className="h-52 w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17956961881212/439x320.png"
                  alt="News 3"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className="w-[2px] h-3.5 bg-[#6200ea] inline-block"></span>
                    <span>Բանկային</span>
                  </div>

                  <h3 className="text-[15px] font-bold text-[#222222] leading-snug mb-6">
                    Evocabank-ը ստացել է ISO/IEC 27001:2022 միջազգային հավաստագիր
                  </h3>
                </div>

                <span className="text-xs text-gray-400">31.08.2025</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* EXCHANGE RATES AND ADDRESSES SECTION */}
      <section className="relative bg-[#eef1f9] px-10 pt-8 pb-24 overflow-hidden">
        <div className="max-w-[1160px] mx-auto flex items-start justify-between gap-12">
          {/* Ձախ մաս՝ ծանուցում և փոխարժեքների քարտ */}
          <div className="flex-1 max-w-[680px]">
            <p className="text-[15px] font-semibold text-[#222222] leading-[1.65] mb-8">
              20,000 ԱՄՆ դոլարից ավել կամ դրան համարժեք այլ արտարժույթի փոխարժեքով գործարքը հաստատվում է Բանկի հայեցողությամբ և Բանկի կողմից որոշված փոխարժեքով։ 100,000 դրամ կամ դրան համարժեք արտարժույթից ավելի փոխանակման գործարքների իրականացման համար անհրաժեշտ է ներկայացնել անձը հաստատող փաստաթուղթ։
            </p>

            {/* Ներդիրներ */}
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setRateTab("cash")}
                className={`px-6 py-3.5 rounded-t-xl font-semibold cursor-pointer transition-colors ${
                  rateTab === "cash"
                    ? "bg-white text-[#222222] shadow-[0_-4px_14px_rgba(31,41,55,0.05)]"
                    : "text-gray-500 hover:text-[#222222]"
                }`}
              >
                Կանխիկ
              </button>

              <button
                type="button"
                onClick={() => setRateTab("noncash")}
                className={`px-6 py-3.5 rounded-t-xl font-semibold cursor-pointer transition-colors ${
                  rateTab === "noncash"
                    ? "bg-white text-[#222222] shadow-[0_-4px_14px_rgba(31,41,55,0.05)]"
                    : "text-gray-500 hover:text-[#222222]"
                }`}
              >
                Անկանխիկ
              </button>

              <button
                type="button"
                onClick={() => setRateTab("transfers")}
                className={`px-6 py-3.5 rounded-t-xl font-semibold cursor-pointer transition-colors ${
                  rateTab === "transfers"
                    ? "bg-white text-[#222222] shadow-[0_-4px_14px_rgba(31,41,55,0.05)]"
                    : "text-gray-500 hover:text-[#222222]"
                }`}
              >
                Ուղղու փոխարժեք
              </button>

              <button
                type="button"
                onClick={() => setRateTab("terminal")}
                className={`px-6 py-3.5 rounded-t-xl font-semibold cursor-pointer transition-colors ${
                  rateTab === "terminal"
                    ? "bg-white text-[#222222] shadow-[0_-4px_14px_rgba(31,41,55,0.05)]"
                    : "text-gray-500 hover:text-[#222222]"
                }`}
              >
                Ռուբլու կանխիկ մուտք
              </button>
            </div>

            {/* Փոխարժեքների հիմնական քարտ */}
            <div className="bg-white rounded-2xl rounded-tl-none p-7 shadow-[0_10px_30px_rgba(31,41,55,0.06)] grid grid-cols-[1.25fr_1fr] gap-8 items-center">
              <div>
                <div className="grid grid-cols-[1.1fr_1fr_1fr] text-xs text-gray-400 pb-3">
                  <span></span>
                  <span className="text-center">Առք</span>
                  <span className="text-center">Վաճառք</span>
                </div>

                <div className="divide-y divide-gray-100">
                  {currencyRates.map((row) => (
                    <div key={row.code} className="grid grid-cols-[1.1fr_1fr_1fr] items-center py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="text-lg leading-none">{row.flag}</span>
                        <span className="text-sm font-bold text-[#222222]">{row.code}</span>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#222222]">
                        <span className="text-red-500 text-[10px]">▼</span>
                        <span>{row.buy}</span>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#222222]">
                        <span className="text-emerald-500 text-[10px]">▲</span>
                        <span>{row.sell}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 mt-1 text-xs">
                  <span className="text-gray-400">Թարմացվել է՝ 13.12.26</span>
                  <button
                    type="button"
                    className="text-[#6200ea] font-bold hover:underline cursor-pointer"
                  >
                    Այլ արժույթներ
                  </button>
                </div>
              </div>

              {/* Ունեմ / Կստանամ */}
              <div className="flex flex-col gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-2">
                    Ունեմ
                  </label>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white flex items-center justify-between">
                    <select
                      value={haveCurrency}
                      onChange={(e) => setHaveCurrency(e.target.value)}
                      className="w-full appearance-none bg-transparent text-sm font-bold text-[#6200ea] pr-6 outline-none cursor-pointer"
                    >
                      <option value="AMD">AMD</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="RUB">RUB</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#6200ea] pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-2">
                    Կստանամ
                  </label>
                  <div className="relative border border-gray-200 rounded-md px-4 py-3 bg-white flex items-center justify-between">
                    <select
                      value={wantCurrency}
                      onChange={(e) => setWantCurrency(e.target.value)}
                      className="w-full appearance-none bg-transparent text-sm font-bold text-[#6200ea] pr-6 outline-none cursor-pointer"
                    >
                      <option value="USD">USD</option>
                      <option value="AMD">AMD</option>
                      <option value="EUR">EUR</option>
                      <option value="RUB">RUB</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#6200ea] pointer-events-none" />
                  </div>
                  <p className="text-[11px] text-gray-400 mt-2">
                    1 {haveCurrency} ≈ {convertedPreview} {wantCurrency}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Աջ մաս՝ Մեր հասցեները */}
          <div className="w-[340px] shrink-0 pt-2">
            <h2 className="text-[32px] font-bold text-[#222222] leading-tight mb-3">
              Մեր հասցեները
            </h2>

            <p className="text-xs text-gray-500 leading-relaxed mb-7">
              Բանկի հասցեները, աշխատաժամերը, բանկոմատները
            </p>

            <div className="relative w-64 h-44 mb-7 flex items-center justify-center">
              <img
                src="https://www.evoca.am/img/addresses.png"
                alt="Yerevan Map"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-2 bg-[#e2def7] hover:bg-[#d7d1f5] text-[#6200ea] text-xs font-semibold px-6 py-3 rounded-full cursor-pointer transition-colors"
            >
              <span>Դիտել քարտեզը</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="relative bg-[#f7f2fc] px-10 py-24 overflow-hidden">
        {/* Ձախ վերին ձեռքի նկար */}
        <img
          src="https://www.evoca.am/img/reviews/hand2.png"
          alt="Testimonial Left Hand"
          className="hidden md:block absolute top-6 left-[18%] w-28 h-auto object-contain pointer-events-none select-none"
        />

        {/* Աջ վերին ձեռքի նկար */}
        <img
          src="https://www.evoca.am/img/reviews/hand1.png"
          alt="Testimonial Right Hand"
          className="hidden md:block absolute top-14 right-[18%] w-28 h-auto object-contain pointer-events-none select-none"
        />

        {/* Ձախ ներքևի մանուշակագույն ալիքավոր դեկոր */}
        <svg
          viewBox="0 0 28 90"
          className="hidden sm:block absolute bottom-20 left-[23%] w-5 h-16 text-[#8b3dff] pointer-events-none"
          fill="none"
        >
          <path
            d="M14 4 L22 14 L6 26 L22 38 L6 50 L22 62 L6 74 L14 84"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Աջ ներքևի վարդագույն/մանուշակագույն ալիքավոր դեկոր */}
        <svg
          viewBox="0 0 28 90"
          className="hidden sm:block absolute bottom-16 right-[21%] w-5 h-16 text-[#e01ee8] pointer-events-none"
          fill="none"
        >
          <path
            d="M14 4 L22 14 L6 26 L22 38 L6 50 L22 62 L6 74 L14 84"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="max-w-[780px] mx-auto text-center relative z-10">
          {/* 5 դեղին աստղ */}
          <div className="flex items-center justify-center gap-2.5 mb-7">
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className="w-7 h-7 fill-[#f5d000] text-[#f5d000]"
              />
            ))}
          </div>

          {/* Մեջբերում և չակերտներ */}
          <div className="relative px-10">
            <span
              aria-hidden="true"
              className="hidden sm:inline-block absolute -top-2 left-0 text-3xl font-black text-[#6200ea] select-none"
            >
              “
            </span>

            <p className="text-[17px] leading-[1.75] text-[#222222] font-normal">
              {currentTestimonial.quotePrefix}
              <span className="text-[#6200ea] underline underline-offset-2 font-medium">
                {currentTestimonial.highlight}
              </span>
              {currentTestimonial.quoteSuffix}
            </p>

            <span
              aria-hidden="true"
              className="hidden sm:inline-block absolute bottom-1 right-0 text-3xl font-black text-[#6200ea] select-none"
            >
              ”
            </span>
          </div>

          {/* Հեղինակ */}
          <div className="mt-8">
            <p className="text-sm font-bold text-[#222222]">
              {currentTestimonial.author}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {currentTestimonial.role}
            </p>
          </div>

          {/* Կետային ինդիկատորներ */}
          <div className="flex items-center justify-center gap-3 mt-9">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTestimonial(idx)}
                aria-label={`Testimonial ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${
                  activeTestimonial === idx ? "bg-[#6200ea]" : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM TIMESTAMP BAR */}
      <div className="bg-white px-8 py-4 flex justify-end">
        <span className="text-xs text-gray-500">
          Թարմացվել է՝ 14/12/2026 10:41
        </span>
      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-[1260px] mx-auto px-10 py-14 grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1.2fr_1fr_1.1fr] gap-10 text-xs">
          {/* Սյուն 1՝ Լոգո, հասցե, վերահսկում և ITA */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-[#222222] mb-6">
                <img src="data:image/png;base64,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" alt="" srcset="" />
              </div>

              <p className="text-gray-600 leading-relaxed mb-5">
                ք. Երևան, 0010,
                <br />
                Հանրապետության 44/2
              </p>

              <p className="font-bold text-[#222222] leading-relaxed mb-4">
                Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից
              </p>

              <p className="text-[11px] text-gray-400 mb-6">
                1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ
              </p>

              <div className="inline-flex flex-col items-center text-gray-500">
                <img
                  src="https://www.evoca.am/img/temp/ita-logo.svg"
                  alt="ITA International Technical Alliance"
                  className="max-h-14 w-auto object-contain mb-1"
                />
                <span className="text-[9px] tracking-wider uppercase text-gray-400">
                  INTERNATIONAL TECHNICAL ALLIANCE
                </span>
              </div>
            </div>
          </div>

          {/* Սյուն 2՝ Բանկի մասին */}
          <div>
            <h3 className="text-sm font-bold text-[#222222] mb-5">
              Բանկի մասին
            </h3>
            <ul className="space-y-3 text-gray-600">
              {aboutLinks.map((item) => (
                <li key={item}>
                  <a href="#about" className="hover:text-[#6200ea] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Սյուն 3՝ Օգտակար հղումներ */}
          <div>
            <h3 className="text-sm font-bold text-[#222222] mb-5">
              Օգտակար հղումներ
            </h3>
            <ul className="space-y-3.5 text-gray-600">
              {usefulLinks.map((item) => (
                <li key={item} className="leading-relaxed">
                  <a href="#useful" className="hover:text-[#6200ea] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Սյուն 4՝ Այլ հղումներ */}
          <div>
            <h3 className="text-sm font-bold text-[#222222] mb-5">
              Այլ հղումներ
            </h3>
            <ul className="space-y-3 text-gray-600">
              {otherLinks.map((item) => (
                <li key={item}>
                  <a href="#other" className="hover:text-[#6200ea] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Սյուն 5՝ Սոց. ցանցեր, App Store / Google Play, կապ */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-5 text-gray-400 font-bold text-sm">
              <a href="#facebook" className="hover:text-[#6200ea] transition-colors">f</a>
              <a href="#instagram" className="hover:text-[#6200ea] transition-colors">◎</a>
              <a href="#youtube" className="hover:text-[#6200ea] transition-colors">▶</a>
              <a href="#linkedin" className="hover:text-[#6200ea] transition-colors">in</a>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="bg-black text-white rounded-md px-3 py-1.5 cursor-pointer">
                <p className="text-[8px] text-gray-300 leading-none">Download on the</p>
                <p className="text-xs font-semibold leading-tight mt-0.5">App Store</p>
              </div>
              <div className="bg-black text-white rounded-md px-3 py-1.5 cursor-pointer">
                <p className="text-[8px] text-gray-300 leading-none">GET IT ON</p>
                <p className="text-xs font-semibold leading-tight mt-0.5">Google Play</p>
              </div>
            </div>

            <div className="space-y-3.5 text-[#6200ea] font-medium pt-1">
              <div>
                <a href="#addresses" className="hover:underline leading-relaxed block">
                  Բանկի հասցեները և աշխատաժամերը
                </a>
              </div>
              <div>
                <a href="#contact" className="hover:underline block">
                  Կապ մեզ հետ
                </a>
              </div>
              <div>
                <a href="tel:+37410605555" className="hover:underline block">
                  +374 10 605555
                </a>
              </div>
              <div>
                <a href="tel:8444" className="hover:underline block">
                  8444
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ներքևի իրավական ծանուցում և լոգոներ */}
        <div className="bg-[#f4f4f6] px-10 py-6">
          <div className="max-w-[1260px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
            <p className="text-[10px] text-gray-500 leading-relaxed max-w-[650px]">
              Հարգելի՛ այցելու, Կայքի որևէ տեղեկատվության վերաբերյալ տարբեր լեզուներում անհամապատասխանություն, ինչպես նաև ռուսերեն և անգլերեն լեզուներում ոչ ամբողջական նյութ տեսնելու դեպքում խնդրում ենք առաջնորդվել հայերեն տարբերակով։ «Էվոկաբանկ» ԲԲԸ-ն պատասխանատվություն չի կրում իր ինտերնետային կայքում հղված այլ անձանց ինտերնետային կայքերի բովանդակության ստուգության և արժանահավատության, այնտեղ տեղադրված գովազդների, ինչպես նաև երրորդ անձանց կողմից այդ կայքերում տեղադրված տեղեկատվության օգտագործման հնարավոր հետևանքների համար։
            </p>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <img src="https://www.evoca.am/img/temp/partners/partner-1.png" alt="Partner Logo 1" className="max-h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-2.png" alt="Partner Logo 2" className="max-h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-6.png" alt="fininfo" className="max-h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-3.png" alt="abcfinance.am" className="max-h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-3.png" alt="Partner Logo 5" className="max-h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-3.png" alt="arca" className="max-h-7 w-auto object-contain opacity-80" />
              <img src="https://www.evoca.am/img/temp/partners/partner-7.png" alt="ACRA credit bureau" className="max-h-7 w-auto object-contain opacity-80" />
            </div>
          </div>
        </div>

        {/* Ներքևի աջ չաթի լողացող կոճակ */}
        <button
          type="button"
          className="fixed bottom-4 right-5 z-40 inline-flex items-center gap-2.5 bg-[#8f3dff] hover:bg-[#7b28f5] text-white text-xs font-semibold px-5 py-3 rounded-xl shadow-lg cursor-pointer transition-colors"
        >
          <MessageSquare className="w-4 h-4 fill-white" />
          <span>Գրեք մեզ, մենք օնլայն ենք !</span>
        </button>
      </footer>
    </div>
  )
}