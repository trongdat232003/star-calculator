import React, { useState } from "react";

const StarCalculator = () => {
  const [currentRating, setCurrentRating] = useState("");
  const [currentReviews, setCurrentReviews] = useState("");
  const [targetRating, setTargetRating] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [requiredReviews, setRequiredReviews] = useState(0);

  // ✅ Làm tròn đến 1 chữ số thập phân dựa theo chữ số thập phân thứ 2
  const roundToOne = (value) => {
    if (isNaN(value)) return 0;
    const secondDecimal = Math.floor((value * 100) % 10);
    const rounded =
      secondDecimal >= 5
        ? Math.ceil(value * 10) / 10
        : Math.floor(value * 10) / 10;
    return Math.min(5, Math.max(0, rounded)); // giới hạn 0–5
  };

  const handleCalculate = (e) => {
    e.preventDefault();

    const currentRateRaw = parseFloat(currentRating);
    const targetRateRaw = parseFloat(targetRating);
    const currentCount = Math.max(
      0,
      Math.round(parseFloat(currentReviews)) || 0
    );

    const currentRate = roundToOne(currentRateRaw);
    const targetRate = roundToOne(targetRateRaw);

    // ⚙️ Validation
    if (!currentRate || !currentCount || !targetRate) {
      alert("Vui lòng điền đầy đủ thông tin!!!!!!");
      return;
    }

    if (currentRate < 0 || currentRate > 5) {
      alert("Đánh giá hiện tại phải từ 0 đến 5!");
      return;
    }

    if (targetRate < 0 || targetRate > 5) {
      alert("Đánh giá mục tiêu phải từ 0 đến 5!");
      return;
    }

    if (targetRate <= currentRate) {
      alert("Đánh giá mục tiêu phải lớn hơn đánh giá hiện tại!");
      return;
    }

    if (currentCount <= 0) {
      alert("Số đánh giá hiện tại phải lớn hơn 0!");
      return;
    }

    if (targetRate >= 5) {
      setRequiredReviews("∞");
      setShowResult(true);
      return;
    }

    // ✅ Công thức: x = (N × (D - R)) / (5 - D)
    const numerator = currentCount * (targetRate - currentRate);
    const denominator = 5 - targetRate;

    const needed = Math.ceil(numerator / denominator); // làm tròn lên số nguyên

    setRequiredReviews(needed);
    setShowResult(true);

    // Cuộn xuống kết quả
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
          <h1>⭐ Star Calculator</h1>
          <p>Tính toán số sao cần thiết để đạt được đánh giá mong muốn</p>
        </div>

        <form onSubmit={handleCalculate}>
          <div className="input-row">
            <div className="input-column">
              <label htmlFor="currentRating">Đánh giá hiện tại</label>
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
              <label htmlFor="targetRating">Đánh giá mục tiêu</label>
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
            <label htmlFor="currentReviews">Số đánh giá hiện tại</label>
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
                Tính lại
              </button>
            )}
          </div>
        </form>

        {showResult && (
          <div className="result-container" id="result">
            <div className="result-box">
              <h3>Bạn cần thêm</h3>
              <div className="result-number">
                {requiredReviews === "∞" ? "Vô hạn" : String(requiredReviews)}
              </div>
              <div className="result-label">đánh giá 5 sao</div>
              <p
                style={{
                  marginTop: "12px",
                  fontSize: "0.9375rem",
                  opacity: 0.9,
                }}
              >
                {requiredReviews === "∞"
                  ? "Không thể đạt tuyệt đối 5.0 do đã có đánh giá thấp hơn."
                  : `để đạt được đánh giá ${roundToOne(targetRating)} sao`}
              </p>
            </div>

            <div className="success-alert">
              <h5>Bạn muốn cải thiện đánh giá của mình?</h5>
              <p>
                Chúng tôi có thể giúp bạn tăng số lượt đánh giá tích cực một
                cách tự nhiên và hiệu quả.
              </p>
              <a
                href="https://hyperz.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-service"
              >
                Khám phá dịch vụ tại HyperZ →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StarCalculator;
