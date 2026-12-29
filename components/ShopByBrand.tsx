export default function ShopByBrand() {
  return (
    <div
      className="flex flex-col gap-[16px] items-start relative w-full h-[174px]"
      data-name="Shop by Brand"
    >
      <div
        className="flex items-center justify-between overflow-clip relative shrink-0 w-[1368px]"
        data-name="Section heading"
      >
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[1148px]"
          data-name="Heading"
        >
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[23px] w-[1148px]">
            Shop by Brand
          </p>
        </div>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="block cursor-pointer font-bold leading-[0] relative shrink-0 text-[#1453d8] text-[12px] whitespace-nowrap"
          data-route="22:1861"
        >
          <p className="leading-[1.32] whitespace-pre">{`View all  ›`}</p>
        </a>
      </div>
      <div
        className="flex flex-col items-start relative shrink-0 w-[1368px]"
        data-name="Featured brand grid"
      >
        <div
          className="cursor-pointer flex gap-[12px] items-start relative shrink-0 w-[1368px]"
          data-name="Brand row"
        >
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6182"
            data-name="Brand · TBI"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <div
                className="absolute h-[51px] left-[40px] top-[8px] w-[66px]"
                data-name="TBI crest"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/c15be5a51b8a9753.png"
                />
              </div>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Imported essentials
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6434"
            data-name="Brand · NOVA"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#1754cc] text-[20px] text-center top-[29.5px] w-[138px]">
                NOVA
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Mobile
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6532"
            data-name="Brand · PULSE"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#087b75] text-[20px] text-center top-[29.5px] w-[138px]">
                PULSE
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Audio
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6630"
            data-name="Brand · ACTIVE"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#273b62] text-[20px] text-center top-[29.5px] w-[138px]">
                ACTIVE
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Wearables
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6728"
            data-name="Brand · STUDIO"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#452d72] text-[20px] text-center top-[29.5px] w-[138px]">
                STUDIO
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Audio
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6826"
            data-name="Brand · PRODRIVE"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#b16a09] text-[20px] text-center top-[29.5px] w-[138px]">
                PRODRIVE
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Tools
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:6924"
            data-name="Brand · ULTRA"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#192d52] text-[20px] text-center top-[29.5px] w-[138px]">
                ULTRA
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Computing
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-white block border border-[#dde4ef] border-solid h-[128px] relative rounded-[12px] shrink-0 w-[160px]"
            data-route="36:7022"
            data-name="Brand · URBAN"
          >
            <div
              className="absolute bg-[#f3f6fa] h-[83px] left-[6px] rounded-[8px] top-[6px] w-[146px]"
              data-name="Brand mark background"
            >
              <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[73px] text-[#8c5e32] text-[20px] text-center top-[29.5px] w-[138px]">
                URBAN
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[79px] text-[#667085] text-[13px] text-center top-[99px] w-[148px]">
              Lifestyle
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
