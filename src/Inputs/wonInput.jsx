import React from 'react'
import { Flag, InputBox, InputLine } from '../appStyle'

const WonInput = ({
    darkMode,
    active,
    setActive,
    clicked,
    setClicked,
    value,
    onChange }) => {
    return (
        <>
            <InputBox
                $darkMode={darkMode}
                $active={active === "WON"}
                $clicked={clicked === "WON"}
                onClick={() => setClicked(prev => prev === "WON" ? null : "WON")}
                onMouseEnter={!darkMode ? () => setActive("WON") : undefined}
                onMouseLeave={!darkMode ? () => setActive(null) : undefined}>
                <label>Amount</label>
                <InputLine>
                    <input type="text"
                        placeholder="WON - South Korea Won"
                        value={value}
                        onChange={onChange} />
                    <Flag src="https://flagcdn.com/kr.svg" alt="KR Flag" />
                </InputLine>
            </InputBox>
        </>
    )
}

export default WonInput