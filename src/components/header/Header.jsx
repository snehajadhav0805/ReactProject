import HpTickerSlider from "./hp-ticker-slider/HpTickerSlider";
import HeaderMenu from "./menu/Menu";
import TopMenu from "./top-menu/TopMenu";

function Header() {
  return (
    <>
      <header>
        <TopMenu />
        <HeaderMenu />
        <HpTickerSlider />
      </header>
    </>
  );
}

export default Header;
