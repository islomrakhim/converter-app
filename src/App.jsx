import { useState } from 'react'
import bell from './assets/bell.svg'
import charts from './assets/charts.svg'
import coins from './assets/coins.svg'
import plane from './assets/plane.svg'
import './toggleStyle.css'

import {
  AppContainer,
  AppWrap,
  FooterBtn,
  FooterWrap,
  Icon,
  InputsWrap,
  Label,
  Section,
  SectionsWrap,
  SwitchCon,
} from './appStyle'
import UsdInput from './Inputs/usdInput'
import WonInput from './Inputs/wonInput'
import AudInput from './Inputs/audInput'

function App() {
  const [active, setActive] = useState(null);
  const [clicked, setClicked] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const [usdInputValue, setUsdInputValue] = useState("");
  const [wonInputValue, setWonInputValue] = useState("");
  const [audInputValue, setAudInputValue] = useState("");

  const RATES = {
    USD_to_WON: 1300,
    USD_to_AUD: 1.52,
  };

  function handleUSDChange(e) {
    const usdValue = e.target.value;
    setUsdInputValue(usdValue);

    const n = parseFloat(usdValue);
    if (isNaN(n)) {
      setWonInputValue(0);
      setAudInputValue(0);
      return;
    }
    setWonInputValue(String(Math.round(n * RATES.USD_to_WON)));
    setAudInputValue((n * RATES.USD_to_AUD).toFixed(2))
  }

  function handleWONChange(e) {
    const wonValue = e.target.value;
    setWonInputValue(wonValue);

    const n = parseFloat(wonValue);
    if (isNaN(n)) {
      setUsdInputValue(0);
      setAudInputValue(0);
      return;
    }
    const usd = n / RATES.USD_to_WON;
    setUsdInputValue(usd.toFixed(2));
    setAudInputValue((usd * RATES.USD_to_AUD).toFixed(2));
  }

  function handleAUDChange(e) {
    const audValue = e.target.value;
    setAudInputValue(audValue);

    const n = parseFloat(audValue);
    if (isNaN(n)) {
      setUsdInputValue(0);
      setWonInputValue(0);
      return;
    }

    const usd = n / RATES.USD_to_AUD;
    setUsdInputValue(usd.toFixed(2));
    setWonInputValue(String(Math.round(usd * RATES.USD_to_WON)))
  }

  return (
    <>
      <AppWrap $darkMode={darkMode}>
        <AppContainer $darkMode={darkMode}>
          <SectionsWrap
            $darkMode={darkMode}>
            <Section
              $primary>
              <Icon src={coins} />
              <p>Convert</p>
            </Section>
            <Section
              $active={active === "send"}
              onMouseEnter={() => setActive("send")}
              onMouseLeave={() => setActive(null)}>
              <Icon src={plane} />
              <p>Send</p>
            </Section>
            <Section
              $active={active === "charts"}
              onMouseEnter={() => setActive("charts")}
              onMouseLeave={() => setActive(null)}>
              <Icon src={charts} />
              <p>Charts</p>
            </Section>
            <Section
              $darkMode={darkMode}
              $active={active === "alert"}
              onMouseEnter={() => setActive("alert")}
              onMouseLeave={() => setActive(null)}>
              <Icon src={bell} />
              <p>Alert</p>
            </Section>
          </SectionsWrap>
          <InputsWrap>
            <UsdInput
              darkMode={darkMode}
              active={active}
              setActive={setActive}
              clicked={clicked}
              setClicked={setClicked}
              value={usdInputValue}
              onChange={handleUSDChange} />
            <WonInput
              darkMode={darkMode}
              active={active}
              setActive={setActive}
              clicked={clicked}
              setClicked={setClicked}
              value={wonInputValue}
              onChange={handleWONChange}
            />
            <AudInput
              darkMode={darkMode}
              active={active}
              setActive={setActive}
              clicked={clicked}
              setClicked={setClicked}
              value={audInputValue}
              onChange={handleAUDChange}
            />
          </InputsWrap>
          <FooterWrap>
            <SwitchCon>
              <label className="switch">
                <input type="checkbox"
                  onChange={(e) => setDarkMode(e.target.checked)} />
                <span className="slider round"></span>
              </label>
              <Label>{darkMode ? "Tap to switch to light mode" : "Tap to switch to dark mode"}</Label>
            </SwitchCon>
            <FooterBtn>Convert</FooterBtn>
          </FooterWrap>
        </AppContainer>
      </AppWrap>
    </>
  )
}

export default App
