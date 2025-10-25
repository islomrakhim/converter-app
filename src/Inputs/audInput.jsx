import React from 'react'
import { Flag, InputBox, InputLine } from '../appStyle'

const AudInput = ({ darkMode, active, clicked, setClicked, setActive, onChange, value }) => {
    return (
        <InputBox
            $darkMode={darkMode}
            $active={active === "AUD"}
            $clicked={clicked === "AUD"}
            onClick={() => setClicked(prev => prev === "AUD" ? null : "AUD")}
            onMouseEnter={!darkMode ? () => setActive("AUD") : undefined}
            onMouseLeave={!darkMode ? () => setActive(null) : undefined}>
            <label>Amount</label>
            <InputLine>
                <input
                    type="text"
                    placeholder="AUD - Australian Dollar"
                    value={value}
                    onChange={onChange}
                />
                <Flag src="https://flagcdn.com/au.svg" alt="AU Flag" />
            </InputLine>
        </InputBox>
    )
}

export default AudInput