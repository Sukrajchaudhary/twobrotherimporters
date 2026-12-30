const icons = {
  blueDot: "2bdc8ec325b5d9ca.svg",
  amberDot: "984c6456f52f5add.svg",
  alert: "86422dd7c4e87d44.svg",
  box: "1f8e2f61bafe32a9.svg",
  check: "d9400280fa3c11d4.svg",
  bag: "96bf56a303217dbb.svg",
  store: "312b4cb55d6d023f.svg",
  gridActive: "4e34e72c1c6b68f7.svg",
  boxNav: "287cc6871a8ce5f9.svg",
  bagNav: "939df42896fc7942.svg",
  info: "86e7f1ca9e2bd2ac.svg",
  home: "aad8e54a3473f970.svg",
  chevron: "a21c144dedd3c7db.svg",
  calendar: "54fafac29ba26bb8.svg",
  lowDot: "dbbd6e943004e6a5.svg",
  zeroDot: "1ff01ae343e3ed86.svg",
  stockDot: "36752cd2c9a9ef3b.svg",
  activeDot: "5ffebf5a9e1df2d2.svg",
  eye: "24abc147080649fa.svg",
  edit: "4a0c266dcf732929.svg",
  trash: "57267dc80387b365.svg",
  redBox: "a6631ab1f8851ff7.svg",
  plus: "f26509d861edd0f7.svg",
  download: "425e0b2225557be4.svg",
  gridNav: "ae302353c58744f8.svg",
  boxActive: "7772ff304b901479.svg",
  search: "a1b6ee54dad1cc22.svg",
  select: "a14834df8146f91b.svg",
  sort: "875f5b3c25a789cd.svg",
  tableBlue: "d81f2c4fd19dd25b.svg",
  bagActive: "f3d54d4fb064f8de.svg",
  tableAmber: "073acddbda07ffda.svg",
  menu: "e970b28b3273e331.svg",
  mobileGridActive: "fc58d728457a0cd8.svg",
  mobileBox: "c42d047270b76d61.svg",
  mobileBag: "7310dfe657235c7f.svg",
  mobileGrid: "03a7ee7593e99a1a.svg",
  mobileBoxActive: "fe170b35bcb90231.svg",
  mobileBagActive: "04d50cb531b689fe.svg",
  cancel: "20a9f27ee67a6486.svg",
  close: "ad94d5a223cf30a9.svg",
  image: "a64f3ede757bde26.svg",
  arrow: "70cace445d288445.svg",
  save: "2915185cec5a33b3.svg",
  editWhite: "dff7eb4a64426f9e.svg",
  greenDot: "7094e7feb4b11a4f.svg",
  addItem: "f804003c8bb14ca1.svg",
  remove: "dda622ea8fd83b1c.svg",
  deleteIcon: "d647c4aaea9c236a.svg",
  deleteWhite: "fa5021e1ea9c7ef2.svg",
} as const;
export type IconName = keyof typeof icons;
export default function Icon({ name }: { name: IconName }) {
  return (
    <img
      alt=""
      aria-hidden="true"
      src={"/admin/" + icons[name]}
      className="shrink-0"
    />
  );
}
