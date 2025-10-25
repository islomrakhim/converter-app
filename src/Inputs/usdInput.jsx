import React from 'react'
import { Flag, InputBox, InputLine } from '../appStyle'

const UsdInput = ({
    darkMode,
    active,
    setActive,
    clicked,
    setClicked,
    onChange,
    value }) => {
    return (
        <InputBox
            $darkMode={darkMode}
            $active={active === "USD"}
            $clicked={clicked === "USD"}
            onClick={() => setClicked(prev => prev === "USD" ? null : "USD")}
            onMouseEnter={!darkMode ? () => setActive("USD") : undefined}
            onMouseLeave={!darkMode ? () => setActive(null) : undefined}>
            <label>Amount</label>
            <InputLine>
                <input
                    type="text"
                    placeholder="USD - US Dollar"
                    onChange={onChange}
                    value={value} />
                <Flag src="https://flagcdn.com/us.svg" alt="US Flag" />
            </InputLine>
        </InputBox>
    )
}

export default UsdInput