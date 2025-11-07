"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QRGenerator() {
  const [inputNumber, setInputNumber] = useState("");
  const [qrCodeValue, setQrCodeValue] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputNumber(value);
    setError(null);
  };

  const handleGenerate = () => {
    // Input validation
    if (!inputNumber.trim()) {
      setError("숫자를 입력해주세요");
      return;
    }

    if (!/^\d+$/.test(inputNumber)) {
      setError("숫자만 입력 가능합니다");
      return;
    }

    if (inputNumber.length > 20) {
      setError("20자 이내로 입력해주세요");
      return;
    }

    // Generate QR code
    setQrCodeValue(inputNumber);
    setError(null);
  };

  const handleReset = () => {
    setInputNumber("");
    setQrCodeValue(null);
    setError(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleGenerate();
    }
  };

  return (
    <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
      <h1 className="mb-8 text-center text-3xl font-semibold text-gray-800">
        QR 코드 생성기
      </h1>

      {!qrCodeValue ? (
        <div className="flex flex-col gap-6">
          <div>
            <input
              type="text"
              inputMode="numeric"
              value={inputNumber}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="숫자 입력"
              className={`w-full rounded-lg border-2 px-4 py-3 text-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                error
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300"
              }`}
              aria-label="숫자 입력"
              aria-invalid={!!error}
              aria-describedby={error ? "error-message" : undefined}
            />
            {error && (
              <p
                id="error-message"
                className="mt-2 text-sm text-red-600"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>

          <button
            onClick={handleGenerate}
            className="rounded-lg bg-blue-600 px-6 py-3 text-lg font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:bg-blue-800"
            aria-label="QR 코드 생성하기"
          >
            생성하기
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          <div className="rounded-lg border-4 border-gray-200 bg-white p-4">
            <QRCodeSVG
              value={qrCodeValue}
              size={256}
              level="H"
              includeMargin={false}
            />
          </div>

          <p className="text-lg text-gray-700">
            입력한 숫자: <span className="font-semibold">{qrCodeValue}</span>
          </p>

          <button
            onClick={handleReset}
            className="rounded-lg border-2 border-gray-300 bg-white px-6 py-3 text-lg font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            aria-label="뒤로가기"
          >
            뒤로가기
          </button>
        </div>
      )}
    </div>
  );
}
