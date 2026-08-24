"use client";
import Image from "next/image";
import {
  CalendarDays,
  MapPin,
  Search,
  Users,
  X,
  Award,
  BellRing,
  PiggyBank,
} from "lucide-react";
import hero from "./images/hero-apartment.jpg";
import paris from "./images/paris.jpg";
import london from "./images/london.jpg";
import rome from "./images/rome.jpg";
import amsterdam from "./images/amsterdam.jpg";
import resort from "./images/resort.jpg";
import beach from "./images/beach.jpg";
const destinations = [
  { city: "Paris", price: "$120", image: paris },
  { city: "London", price: "$180", image: london },
  { city: "Rome", price: "$96", image: rome },
  { city: "Amsterdam", price: "$145", image: amsterdam },
];
function Logo({ orange = false }: { orange?: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 ${orange ? "text-orange-500" : "text-white"}`}
    >
      <div className="grid h-12 w-10 place-items-center border-b-[3px] border-current text-[34px]">
        ⌂
      </div>
      <div className="text-[12px] font-black uppercase leading-[11px]">
        Best
        <br />
        Hotels
        <br />
        Prices
      </div>
    </div>
  );
}
function SearchDivider() {
  return <span className="mx-2 hidden h-9 w-px bg-slate-200 lg:block" />;
}

function Feature({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-orange-500">{icon}</span>
      <b className="text-sm uppercase">
        {title}
        <br />
        {subtitle}
      </b>
    </div>
  );
}

function SearchBar() {
  return (
    <div className="mx-auto flex w-full max-w-[1310px] flex-col gap-1 rounded-[28px] bg-white p-2 text-[#101726] shadow-xl lg:h-[82px] lg:flex-row lg:items-center lg:rounded-full">
      <div className="flex min-h-14 flex-1 items-center gap-3 px-5 lg:px-7">
        <MapPin size={20} />
        <span className="text-[17px] text-slate-600">
          Enter a city or hotel
        </span>
      </div>
      <SearchDivider />
      <div className="searchItem">
        <CalendarDays />
        <span>31 Aug. 2026</span>
      </div>
      <SearchDivider />
      <div className="searchItem">
        <CalendarDays />
        <span>07 Sep. 2026</span>
      </div>
      <SearchDivider />
      <div className="searchItem lg:w-[245px]">
        <Users />
        <span>1 Room, 2 Guests</span>
      </div>
      <button className="searchBtn">
        <Search size={27} />
        Search
      </button>
    </div>
  );
}
export default function App() {
  return (
    <main className="min-h-screen bg-white text-[#07142b]">
      <section className="m-0.5 border-t-[3px] border-[#202020] p-3 pb-0">
        <div className="relative min-h-[810px] overflow-hidden rounded-[40px] bg-[#087aa8]">
          <Image
            src={hero}
            alt="Luxury apartment"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#047da8]/55" />
          <header className="relative z-10 mx-auto flex max-w-[1650px] items-center justify-between px-8 py-9 lg:px-20">
            <Logo />
            <div className="flex items-center gap-4 text-sm font-bold text-white">
              <span>English</span>
              <span className="h-7 w-px bg-white/70" />
              <span>COP</span>
            </div>
          </header>
          <div className="relative z-10 mx-auto flex min-h-[620px] max-w-[1580px] flex-col items-center justify-center px-5 pb-8 text-white">
            <h1 className="mb-14 text-center text-[40px] font-black uppercase tracking-[1px] md:text-[58px]">
              Search apartment deals
            </h1>
            <SearchBar />
            <label className="mt-6 flex items-center gap-3 self-center text-lg font-semibold lg:mr-36 lg:self-end">
              <span className="h-7 w-7 rounded-md border border-white" /> Sign
              up for the best hotel deals
            </label>
            <p className="mt-auto pt-20 text-center text-[15px] font-black uppercase tracking-[4px]">
              Find competitive offers on apartments
            </p>
          </div>
        </div>
      </section>
      <div className="flex items-center justify-between border-b px-8 py-7 text-[13px] sm:px-24">
        <span>
          By using BestHotelsPrices, you consent to <u>our use of cookies</u>.
        </span>
        <X />
      </div>
      <section className="px-5 py-12 lg:px-24 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-7 text-[22px] font-extrabold text-slate-700">
          <span className="text-[#2455a5]">
            Booking<span className="text-[#48a8f8]">.com</span>
          </span>
          <span>↗ Expedia</span>
          <span>
            ▣ Hotels<small>.com</small>
          </span>
          <span className="text-[#08a9e5]">priceline.com</span>
          <span className="bg-[#ff6900] px-2 text-white">K A Y A K</span>
          <span>
            h<span className="text-red-600">●</span>twire
          </span>
          <span className="text-[#ed2856]">trivago</span>
          <span className="text-[#155287]">✣ travelocity</span>
        </div>
      </section>
      <section className="mx-3 rounded-[40px] bg-[#f0f4f8] px-5 pb-10 pt-14 lg:px-24">
        <h2 className="mb-12 text-center text-3xl font-black uppercase lg:text-4xl">
          Popular destinations
        </h2>
        <div className="mx-auto grid max-w-[1680px] gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {destinations.map((d) => (
            <article
              key={d.city}
              className="rounded-[28px] bg-white p-2.5 shadow-[0_14px_35px_rgba(20,40,70,.09)]"
            >
              <Image
                src={d.image}
                alt={d.city}
                className="h-[265px] w-full rounded-[21px] object-cover"
              />
              <div className="px-3 pb-1 pt-5">
                <h3 className="text-2xl font-black">{d.city}</h3>
                <p className="mt-1 text-[16px] text-[#24405f]">
                  Mon, 31 Aug - Mon, 7 Sep
                </p>
                <div className="mt-8 flex items-center justify-between">
                  <strong className="text-xl">from {d.price}</strong>
                  <button className="searchBtn !min-h-0 px-7 py-3 text-base">
                    Find hotels
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-[1680px] gap-5 px-5 py-20 lg:grid-cols-[570px_1fr]">
        <div className="grid grid-cols-[1.5fr_.85fr] gap-5">
          <Image
            src={beach}
            alt="Beach"
            className="h-[200px] w-full rounded-[35px] object-cover"
          />
          <div className="grid place-items-center rounded-[35px] border border-slate-200">
            <b className="text-7xl text-orange-500">H</b>
          </div>
          <div className="col-span-2 flex min-h-[590px] flex-col items-center overflow-hidden rounded-[38px] bg-gradient-to-b from-[#23c9df] to-[#0576a8] px-10 pt-16 text-center text-white">
            <h2 className="text-4xl font-black uppercase leading-tight">
              Best partners
              <br />
              best deals.
            </h2>
            <p className="mt-7 max-w-md text-lg font-semibold leading-8">
              Our partners are industry leaders in online travel booking,
              enabling us to provide an extensive range of offers
            </p>
            <div className="mt-auto flex items-end gap-2">
              <span className="-rotate-12 rounded-3xl bg-white px-7 py-16 text-2xl font-black text-pink-500">
                trivago
              </span>
              <span className="rounded-[40px] bg-[#001c4c] px-12 py-20 text-7xl font-black">
                P
              </span>
              <span className="rotate-12 rounded-3xl bg-yellow-400 px-8 py-14 text-6xl text-navy">
                ↗
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <div className="relative min-h-[600px] overflow-hidden rounded-[40px]">
            <Image src={resort} alt="Resort" fill className="object-cover" />
            <div className="absolute inset-0 bg-[#002d47]/40" />
            <h2 className="relative z-10 p-14 text-5xl font-light uppercase leading-[1.25] text-white">
              Your hotel
              <br />
              experience,
              <br />
              <strong>
                anytime,
                <br />
                anywhere
              </strong>
            </h2>
            <div className="absolute bottom-0 right-14 hidden h-[490px] w-[300px] rounded-t-[58px] border-[8px] border-white bg-white p-5 shadow-2xl md:block">
              <div className="mx-auto mb-10 h-5 w-20 rounded-full bg-slate-600" />
              <Logo orange />
              <h3 className="mt-12 text-xl font-black">CHOOSE BEST DEAL</h3>
              {["Palm Haven Hotel", "Azure Bay Resort"].map((x, i) => (
                <div key={x} className="mt-3 rounded-xl border p-3">
                  <div className="h-12 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-700" />
                  <b className="text-xs">{x}</b>
                  <p className="text-right text-xs font-bold">
                    {i ? 220 : 280}/night
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[38px] border p-10">
            <h3 className="mb-8 text-xl font-black uppercase">
              Why best hotels prices?
            </h3>
            <div className="flex flex-wrap items-center justify-between gap-7">
              <Feature
                icon={<Award size={34} />}
                title="Trusted"
                subtitle="by thousands"
              />
              <Feature
                icon={<PiggyBank size={34} />}
                title="Compare"
                subtitle="& save"
              />
              <Feature
                icon={<BellRing size={34} />}
                title="Smart price"
                subtitle="alert"
              />
              <button className="searchBtn px-8 text-xl">
                <Search />
                Search hotels now
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
