"use client"
import React, { useState, useRef } from 'react';
import styled from 'styled-components';

const VerificationPage = () => {
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (element: HTMLInputElement, index: number) => {
        if (isNaN(Number(element.value))) return;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // Focus next input
        if (element.value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace") {
            if (!otp[index] && index > 0) {
                inputRefs.current[index - 1]?.focus();
            }
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const data = e.clipboardData.getData("text").split("");
        if (data.length === 0) return;

        const newOtp = [...otp];
        let lastFilledIndex = -1;

        data.forEach((char, i) => {
            if (i < 6 && !isNaN(Number(char))) {
                newOtp[i] = char;
                lastFilledIndex = i;
            }
        });
        setOtp(newOtp);

        if (lastFilledIndex !== -1 && lastFilledIndex < 5) {
            inputRefs.current[lastFilledIndex + 1]?.focus();
        } else if (lastFilledIndex === 5) {
            inputRefs.current[5]?.focus();
        }
    };

    return (
        <StyledWrappers>
            <div className="wrapper">
                <div className="card">
                    <div className="title">Verification</div>
                    <p className="subtitle">Enter the 6-digit code sent to your email.</p>
                    <form className="otp-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="otp-container">
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    className="otp-input"
                                    type="text"
                                    name="otp"
                                    maxLength={1}
                                    value={data}
                                    onChange={e => handleChange(e.target, index)}
                                    onKeyDown={e => handleKeyDown(e, index)}
                                    onPaste={handlePaste}
                                    ref={(el) => { inputRefs.current[index] = el; }}
                                />
                            ))}
                        </div>
                        <button className="verify-btn" type="submit">Verify</button>
                    </form>
                </div>
            </div>
        </StyledWrappers>
    );
}

const StyledWrappers = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f0f0f0;

  .wrapper {
    --input-focus: #2d8cf0;
    --font-color: #323232;
    --font-color-sub: #666;
    --bg-color: #fff;
    --main-color: #323232;
  }

  .card {
    padding: 30px;
    background: var(--bg-color);
    border: 2px solid var(--main-color);
    box-shadow: 4px 4px var(--main-color);
    border-radius: 5px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 400px; /* Slightly wider for 6 inputs */
  }

  .title {
    font-size: 25px;
    font-weight: 900;
    color: var(--main-color);
    margin: 0;
  }

  .subtitle {
    font-size: 14px;
    color: var(--font-color-sub);
    margin: -10px 0 10px 0;
    text-align: center;
  }
  
  .otp-form {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      width: 100%;
  }

  .otp-container {
    display: flex;
    gap: 10px;
    justify-content: center;
    width: 100%;
  }

  .otp-input {
    width: 40px;
    height: 40px;
    border-radius: 5px;
    border: 2px solid var(--main-color);
    background-color: var(--bg-color);
    box-shadow: 4px 4px var(--main-color);
    font-size: 20px;
    font-weight: 600;
    color: var(--font-color);
    text-align: center;
    outline: none;
    transition: all 0.2s;
  }

  .otp-input:focus {
    border: 2px solid var(--input-focus);
    transform: translateY(-2px);
  }

  .verify-btn {
    width: 100%;
    height: 40px;
    border-radius: 5px;
    border: 2px solid var(--main-color);
    background-color: var(--bg-color);
    box-shadow: 4px 4px var(--main-color);
    font-size: 17px;
    font-weight: 600;
    color: var(--font-color);
    cursor: pointer;
    transition: all 0.1s;
  }

  .verify-btn:active {
    box-shadow: 0px 0px var(--main-color);
    transform: translate(4px, 4px);
  }
`;

export default VerificationPage;
