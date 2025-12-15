import TabContainer from "./TabContainer";
import "./top_main.css";
function MainTop() {
  return (
    <div className="">
      <div className="main_top_section">
        <h2>
          Reliable Protection. Zero Worries. Zero% GST
          <a href="#">
            <sup class="heading1-super">AO</sup>
          </a>
        </h2>
        <ul className="plan_list ">
          <li>
            No medical checkup required
            <a href="#">
              <sup className="super_script">B</sup>
            </a>
          </li>
          <li>
            10,700+ Network hospitals
            <a href="#">
              <sup className="super_script">C</sup>{" "}
            </a>
          </li>
          <li>
            Cashless approval in 60 mins
            <a href="#">
              <sup className="super_script">D</sup>{" "}
            </a>
          </li>
        </ul>
        <TabContainer selectedTab={"1"} />

        <div className="bottom-links">
          <div class="check-feild">
            <input
              id="term-check"
              type="checkbox"
            />
            <label for="term-check">
              <span class="check-label">
                I agree to the{" "}
                <a
                  href="/legal/privacy-policy"
                  target="_blank"
                  class="check-terms-condition"
                >
                  terms and conditions
                </a>
              </span>
            </label>
          </div>
          <div id="mp-whatsApp" class="check-feild">
            <input
              id="mptc-WhatsApp"
              type="checkbox"
            />
            <label for="mptc-WhatsApp" />
            <span class="check-label">
              I want to receive updates on
              <img
                src="../healthInsurance/images/whatsapp.png"
                class="lazy"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MainTop;
