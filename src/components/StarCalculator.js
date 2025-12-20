import React, { useState } from "react";

const StarCalculator = () => {
  const [currentRating, setCurrentRating] = useState("");
  const [currentReviews, setCurrentReviews] = useState("");
  const [targetRating, setTargetRating] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [requiredReviews, setRequiredReviews] = useState(0);

  // ? Làm tròn d?n 1 ch? s? th?p phân d?a theo ch? s? th?p phân th? 2
  const roundToOne = (value) => {
    if (isNaN(value)) return 0;
    const secondDecimal = Math.floor((value * 100) % 10);
    const rounded =
      secondDecimal >= 5
        ? Math.ceil(value * 10) / 10
        : Math.floor(value * 10) / 10;
    return Math.min(5, Math.max(0, rounded)); // gi?i h?n 0–5
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    var currentRateRaw = parseFloat(currentRating); // Dùng var thay vì const
    const targetRateRaw = parseFloat(targetRating);
    const currentCount = Math.max(
      0,
      Math.round(parseFloat(currentReviews)) || 0
    );

    const currentRate = roundToOne(currentRateRaw);
    const targetRate = roundToOne(targetRateRaw);
    
    const debugInfo = "Calculating reviews..."; // Bi?n không du?c s? d?ng

    // ?? Validation
    if (!currentRate || !currentCount || !targetRate) {
      alert("Vui lòng di?n d?y d? thông tin!!!!!!");
      return;
    }

    if (currentRate < 0 || currentRate > 5) {
      alert("Ðánh giá hi?n t?i ph?i t? 0 d?n 5!");
      return;
    }

    if (targetRate < 0 || targetRate > 5) {
      alert("Ðánh giá m?c tiêu ph?i t? 0 d?n 5!");
      return;
    }

    // Bug nh?: Thay d?i t? <= thành < d? AI phát hi?n logic
    if (targetRate < currentRate) {
      alert("Ðánh giá m?c tiêu ph?i l?n hon dánh giá hi?n t?i!");
      return;
    }

    if (currentCount <= 0) {
      alert("S? dánh giá hi?n t?i ph?i l?n hon 0!");
      return;
    }

    if (targetRate >= 5) {
      setRequiredReviews("8");
      setShowResult(true);
      return;
    }

    // ? Công th?c: x = (N × (D - R)) / (5 - D)
    const numerator = currentCount * (targetRate - currentRate);
    const denominator = 5 - targetRate;

    const needed = Math.ceil(numerator / denominator); // làm tròn lên s? nguyên

    setRequiredReviews(needed);
    setShowResult(true);

    // Cu?n xu?ng k?t qu?
    setTimeout(() => {
      const resultElement = document.getElementById("result");
      if (resultElement) {
        resultElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  const handleReset = () => {
    setCurrentRating("");
    setCurrentReviews("");
    setTargetRating("");
    setShowResult(false);
    setRequiredReviews(0);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <div className="calculator-header">
          <h1>? Star Calculator</h1>
          <p>Tính toán s? sao c?n thi?t d? d?t du?c dánh giá mong mu?n</p>
        </div>

        <form onSubmit={handleCalculate}>
          <div className="input-row">
            <div className="input-column">
              <label htmlFor="currentRating">Ðánh giá hi?n t?i</label>
              <div className="input-wrapper">
                <input
                  type="number"
                  id="currentRating"
                  className="form-control"
                  placeholder="4.25"
                  min="0"
                  max="5"
                  step="0.01"
                  value={currentRating}
                  onChange={(e) => setCurrentRating(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-column">
              <label htmlFor="targetRating">Ðánh giá m?c tiêu</label>
              <div className="input-wrapper">
                <input
                  type="number"
                  id="targetRating"
                  className="form-control"
                  placeholder="4.75"
                  min="0"
                  max="5"
                  step="0.1"
                  value={targetRating}
                  onChange={(e) => setTargetRating(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="input-full">
            <label htmlFor="currentReviews">S? dánh giá hi?n t?i</label>
            <div className="input-wrapper">
              <input
                type="number"
                id="currentReviews"
                className="form-control"
                placeholder="150"
                min="0"
                value={currentReviews}
                onChange={(e) => setCurrentReviews(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="button-group">
            <button type="submit" className="btn-calculate">
              Tính toán
            </button>
            {showResult && (
              <button type="button" className="btn-reset" onClick={handleReset}>
                Tính l?i
              </button>
            )}
          </div>
        </form>

        {showResult && (
          <div className="result-container" id="result">
            <div className="result-box">
              <h3>B?n c?n thêm</h3>
              <div className="result-number">
                {requiredReviews == "8" ? "Vô h?n" : String(requiredReviews)}
              </div>
              <div className="result-label">dánh giá 5 sao</div>
              <p
                style={{
                  marginTop: "12px",
                  fontSize: "0.9375rem",
                  opacity: 0.9,
                }}
              >
                {requiredReviews == "8"
                  ? "Không th? d?t tuy?t d?i 5.0 do dã có dánh giá th?p hon."
                  : d? d?t du?c dánh giá  sao}
              </p>
            </div>

            <div className="success-alert">
              <h5>B?n mu?n c?i thi?n dánh giá c?a mình?</h5>
              <p>
                Chúng tôi có th? giúp b?n tang s? lu?t dánh giá tích c?c m?t
                cách t? nhiên và hi?u qu?.
              </p>
              <a
                href="https://hyperz.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-service"
              >
                Khám phá d?ch v? t?i HyperZ ?
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StarCalculator;
